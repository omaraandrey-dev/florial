import { resizeSanityImageForDisplay } from '../../src/lib/sanityImageUrl.mjs'
import type { ManagerEnv } from './manager/_lib'
import { createProformaPdf, sendOrderEmail, toBase64 } from './_lib/order-documents'
import { createIrrigationProjectPdf } from './_lib/irrigation-project-pdf'
import { validateIrrigationProjectSnapshot } from './_lib/irrigation-project.mjs'
import { checkSameOriginPublicPost, enforcePublicRateLimit, readBoundedRequestBody } from './_lib/public-api-security'
import { dispatchManagerPush } from './manager/push-dispatch'

type OrderRequest = {
  customer_name?: unknown
  phone?: unknown
  email?: unknown
  city?: unknown
  address?: unknown
  delivery_method?: unknown
  payment_method?: unknown
  comment?: unknown
  irrigationProject?: unknown
  items?: unknown
}

type RuntimeEnv = ManagerEnv & { PROFORMA_FONT_URL?: string }

type SanityVariant = {
  _key: string
  name?: string
  nameEn?: string
  nameRu?: string
  sku?: string
  saleHeightCm?: number
  containerVolumeL?: number
  priceEUR?: number
  stockStatus?: string
}
type SanityProduct = {
  _id: string
  name?: string
  sku?: string
  priceEUR?: number
  imageUrl?: string
  _dataset?: 'production' | 'plants'
  saleVariants?: SanityVariant[]
}

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  })

const cleanText = (value: unknown, maxLength = 500): string =>
  typeof value === 'string' ? value.trim().slice(0, maxLength) : ''


const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char] || char)

const handleOrderPost = async ({
  env,
  bodyText,
}: {
  env: RuntimeEnv
  bodyText: string
}) => {
  let body: OrderRequest
  try {
    body = JSON.parse(bodyText) as OrderRequest
  } catch {
    return json({ error: 'Невалидна заявка.' }, 400)
  }

  const customerName = cleanText(body.customer_name, 160)
  const phone = cleanText(body.phone, 50)
  const email = cleanText(body.email, 254)
  const city = cleanText(body.city, 120)
  const address = cleanText(body.address, 500)
  const comment = cleanText(body.comment, 2000)

  const deliveryMethodInput = cleanText(body.delivery_method, 40)
  const courierRates: Record<string, number> = {
    'Слънчев бряг': 0,
    'Несебър': 10,
    'Свети Влас': 10,
    'Тънково': 10,
    'Равда': 10,
    'Кошарица': 10,
    'Ахелой': 10,
    'Александрово': 10,
    'Оризаре': 10,
    'Гюльовца': 10,
    'Медово': 10,
    'Порой': 10,
    'Каблешково': 10,
    'Поморие': 15,
    'Каменар': 15,
    'Лъка': 15,
    'Баня': 15,
    'Бата': 15,
    'Гълъбец': 15,
    'Габерово': 15,
    'Дъбник': 17,
    'Горица': 20,
    'Белодол': 20,
    'Емона': 20,
    'Страцин': 20,
    'Обзор': 20,
    'Приселци': 25,
    'Козичино': 25,
    'Раковсково': 25,
    'Паницово': 25,
  }
  if (!customerName || !phone) {
    return json({ error: 'Моля, попълнете име и телефон.' }, 400)
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: 'Моля, въведете валиден имейл адрес.' }, 400)
  }

  if (!['pickup', 'courier', 'agree'].includes(deliveryMethodInput)) {
    return json({ error: 'Моля, изберете наличен начин на получаване.' }, 400)
  }
  const paymentMethodInput = cleanText(body.payment_method, 40) || 'pay_in_store'
  if (!['pay_in_store', 'bank_transfer'].includes(paymentMethodInput)) {
    return json({ error: 'Избраният начин на плащане не е наличен.' }, 400)
  }
  if (paymentMethodInput === 'bank_transfer' && deliveryMethodInput === 'agree') {
    return json({ error: 'Банков превод е възможен след уточняване на окончателната цена за доставка. Моля, изберете самовземане или доставка с фиксирана цена.' }, 400)
  }
  if (deliveryMethodInput === 'agree' && !city) {
    return json({ error: 'Моля, посочете населено място за уточняване на доставката.' }, 400)
  }

  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 100) {
    return json({ error: 'Количката е празна или съдържа твърде много артикули.' }, 400)
  }

  const requestedItems: Array<{ productId: string; qty: number; expectedPrice: number; catalog: 'production' | 'plants'; variantKey?: string }> = []
  for (const item of body.items) {
    if (!item || typeof item !== 'object') {
      return json({ error: 'Невалиден артикул в количката.' }, 400)
    }
    const productId = cleanText((item as { productId?: unknown }).productId, 120)
    const qty = (item as { qty?: unknown }).qty
    const expectedPrice = (item as { expectedPrice?: unknown }).expectedPrice
    const catalogInput = (item as { catalog?: unknown }).catalog
    const catalog: 'production' | 'plants' = catalogInput === 'plants' ? 'plants' : 'production'
    const variantKey = cleanText((item as { variantKey?: unknown }).variantKey, 120)
    if (!productId || !Number.isInteger(qty) || (qty as number) < 1 || (qty as number) > 999 || typeof expectedPrice !== 'number' || !Number.isFinite(expectedPrice) || expectedPrice < 0 || (catalog === 'plants' && !variantKey)) {
      return json({ error: 'Невалиден артикул, вариант или количество.' }, 400)
    }
    requestedItems.push({ productId, qty: qty as number, expectedPrice, catalog, ...(variantKey ? { variantKey } : {}) })
  }

  const containsPlants = requestedItems.some((item) => item.catalog === 'plants')
  if (containsPlants && deliveryMethodInput === 'courier') {
    return json({ error: 'За поръчки с растения доставката се уточнява индивидуално с Florial.' }, 400)
  }
  if (deliveryMethodInput === 'agree' && !containsPlants) {
    return json({ error: 'Уточняване на доставката по телефона е налично само за поръчки с растения.' }, 400)
  }
  if (deliveryMethodInput === 'courier' && (!Object.prototype.hasOwnProperty.call(courierRates, city) || !address)) {
    return json({ error: 'Моля, изберете населено място от списъка и въведете адрес за куриерска доставка.' }, 400)
  }

  if (!env.DB) return json({ error: 'Сървърът за поръчки не е конфигуриран. Моля, свържете се с нас.' }, 503)

  const sanityProjectId = env.SANITY_PROJECT_ID || 'bxvcy0qs'
  const datasetRequests = (['production', 'plants'] as const).map(async (dataset) => {
    const ids = [...new Set(requestedItems.filter((item) => item.catalog === dataset).map((item) => item.productId))]
    if (!ids.length) return [] as SanityProduct[]
    const query = dataset === 'plants'
      ? '*[_type == "product" && isActive != false && _id in $ids] { _id, name, sku, saleVariants[]{_key, name, nameEn, nameRu, sku, saleHeightCm, containerVolumeL, priceEUR, stockStatus}, "imageUrl": coalesce(mainImage.asset->url, image.asset->url, category->image.asset->url, category->externalImageUrl) }'
      : '*[_type == "product" && isActive != false && _id in $ids] { _id, name, sku, priceEUR, "imageUrl": coalesce(mainImage.asset->url, image.asset->url, externalImageUrl) }'
    const url = new URL(`https://${sanityProjectId}.api.sanity.io/v2024-01-01/data/query/${encodeURIComponent(dataset)}`)
    url.searchParams.set('query', query)
    url.searchParams.set('tag', 'florial.checkout.order-validation')
    url.searchParams.set('$ids', JSON.stringify(ids))
    const response = await fetch(url.toString())
    if (!response.ok) throw new Error('Sanity catalog query failed')
    const result = (await response.json()) as { result?: SanityProduct[] }
    return Array.isArray(result.result) ? result.result.map((product) => ({ ...product, _dataset: dataset })) : []
  })

  let products: SanityProduct[]
  try {
    products = (await Promise.all(datasetRequests)).flat()
  } catch {
    return json({ error: 'Не успяхме да проверим цените и вариантите в каталога. Моля, опитайте отново.' }, 502)
  }

  const productMap = new Map(products.map((product) => [product._dataset + '::' + product._id, product]))
  const hasPlantItems = requestedItems.some((item) => item.catalog === 'plants')
  if (hasPlantItems && deliveryMethodInput === 'courier') {
    return json({ error: 'За поръчки с растения доставката се уточнява индивидуално с Florial.' }, 400)
  }

  if (deliveryMethodInput === 'agree' && !hasPlantItems) {
    return json({ error: 'Този начин на доставка е наличен само за поръчки с растения.' }, 400)
  }

  const orderItems: Array<{ sku: string; name: string; qty: number; price: number; imageUrl?: string; catalog: string; variantKey?: string; variantName?: string; saleHeightCm?: number; containerVolumeL?: number }> = []
  let subtotal = 0

  for (const requested of requestedItems) {
    const product = productMap.get(requested.catalog + '::' + requested.productId)
    if (!product) return json({ error: 'Един или повече продукти вече не са налични. Обновете количката и опитайте отново.' }, 409)
    let price = Number(product.priceEUR)
    let sku = cleanText(product.sku, 100)
    let itemName = cleanText(product.name, 250) || 'Продукт'
    let variant: SanityVariant | undefined
    if (requested.catalog === 'plants') {
      variant = product.saleVariants?.find((candidate) => candidate._key === requested.variantKey)
      if (!variant || variant.stockStatus === 'outOfStock') {
        return json({ error: 'Избраният вариант на растението вече не е наличен. Обновете количката и опитайте отново.' }, 409)
      }
      price = Number(variant.priceEUR)
      if (!Number.isFinite(price) || price <= 0) {
        return json({ error: 'За избрания размер все още не е потвърдена цена. Свържете се с Florial.' }, 409)
      }
      sku = cleanText(variant.sku, 100) || sku
      const variantName = cleanText(variant.name, 200)
      if (variantName) itemName += ' — ' + variantName
      const size = [typeof variant.saleHeightCm === 'number' ? variant.saleHeightCm + ' cm' : '', typeof variant.containerVolumeL === 'number' ? variant.containerVolumeL + ' L' : ''].filter(Boolean).join(', ')
      if (size) itemName += ' (' + size + ')'
    }
    if (!Number.isFinite(price) || price < 0) return json({ error: 'Един или повече продукти вече не са налични. Обновете количката и опитайте отново.' }, 409)
    if (Math.abs(price - requested.expectedPrice) > 0.009) {
      return json({ error: 'Цената на продукт се е променила. Обновете страницата и проверете количката отново.' }, 409)
    }
    orderItems.push({
      sku, name: itemName, qty: requested.qty, price, catalog: requested.catalog,
      ...(variant ? { variantKey: requested.variantKey, variantName: cleanText(variant.name, 200), saleHeightCm: variant.saleHeightCm, containerVolumeL: variant.containerVolumeL } : {}),
      imageUrl: typeof product.imageUrl === 'string' && /^https:\/\//i.test(product.imageUrl) ? product.imageUrl : undefined,
    })
    subtotal += price * requested.qty
  }

  subtotal = Math.round((subtotal + Number.EPSILON) * 100) / 100
  const deliveryFee: number | null = deliveryMethodInput === 'pickup'
    ? 0
    : deliveryMethodInput === 'courier'
      ? courierRates[city]
      : null
  const deliveryMethodLabel = deliveryMethodInput === 'pickup'
    ? 'Самовземане от магазин'
    : deliveryMethodInput === 'courier'
      ? 'Куриерска доставка от инженер Florial — ' + city + ' (' + deliveryFee!.toFixed(2) + ' EUR)'
      : 'Доставка на растения — за уточняване с Florial'
  const grandTotal: number | null = deliveryFee === null
    ? null
    : Math.round((subtotal + deliveryFee + Number.EPSILON) * 100) / 100
  if (!Number.isFinite(subtotal) || subtotal > 10000000) {
    return json({ error: 'Общата стойност на поръчката е невалидна.' }, 400)
  }

  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  const orderNumber = `FL-${datePart}-${crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase()}`
  const orderId = crypto.randomUUID()
  const order = {
    order_number: orderNumber,
    customer_name: customerName,
    phone,
    email: email || null,
    city: deliveryMethodInput === 'pickup' ? 'Самовземане от магазин' : city,
    address: deliveryMethodInput === 'pickup' ? null : address,
    delivery_method: deliveryMethodLabel,
    payment_method: paymentMethodInput,
    comment: comment || null,
    items: orderItems,
    subtotal,
    delivery_fee: deliveryFee,
    total: grandTotal,
    currency: 'EUR',
    status: 'new',
    created_at: new Date().toISOString(),
  }

  try {
    await env.DB.prepare(`
      INSERT INTO orders (
        id,order_number,customer_name,phone,email,city,address,delivery_method,
        payment_method,comment,items,subtotal,subtotal_cents,currency,status,created_at,delivery_fee,total,delivery_fee_cents,total_cents
      ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    `).bind(
      orderId, order.order_number, order.customer_name, order.phone, order.email,
      order.city, order.address, order.delivery_method, order.payment_method, order.comment,
      JSON.stringify(order.items), order.subtotal, Math.round(order.subtotal * 100), order.currency, order.status, order.created_at,
      order.delivery_fee, order.total, order.delivery_fee == null ? null : Math.round(order.delivery_fee * 100),
      order.total == null ? null : Math.round(order.total * 100),
    ).run()
  } catch (error) {
    console.error('D1 order insert failed:', error instanceof Error ? error.message : 'unknown')
    return json({ error: 'Не успяхме да запазим поръчката. Моля, опитайте отново след малко.' }, 502)
  }


  let irrigationProjectEventId: string | null = null
  let irrigationProjectForPdf: Record<string, unknown> | null = null
  if (body.irrigationProject !== undefined && body.irrigationProject !== null) {
    const validation = validateIrrigationProjectSnapshot({
      ...(body.irrigationProject as Record<string, unknown>),
      orderItems,
    })
    if (validation.valid) {
      irrigationProjectForPdf = validation.snapshot as Record<string, unknown>
      irrigationProjectEventId = crypto.randomUUID()
      try {
        await env.DB.prepare(
          'INSERT INTO order_events (id,order_id,order_number,actor_id,actor_name,actor_role,event_type,from_status,to_status,note,metadata,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)',
        ).bind(
          irrigationProjectEventId, orderId, orderNumber, null, 'Florial Irrigation Assistant', 'system',
          'irrigation_project_attached', order.status, order.status,
          'Предварителният проект за поливане е запазен към поръчката.',
          JSON.stringify({ schemaVersion: 1, pdfVersion: 1, deliveryStatus: 'stored', project: irrigationProjectForPdf }),
          new Date().toISOString(),
        ).run()
      } catch (error) {
        console.error('Irrigation project snapshot persistence failed:', error instanceof Error ? error.message : 'unknown')
        irrigationProjectEventId = null
        irrigationProjectForPdf = null
      }
    } else {
      console.warn('Irrigation project snapshot rejected:', validation.reason)
    }
  }

  const updateIrrigationProjectDelivery = async (deliveryStatus: string, detail?: string) => {
    if (!irrigationProjectEventId || !irrigationProjectForPdf) return
    try {
      await env.DB.prepare('UPDATE order_events SET metadata=? WHERE id=?').bind(
        JSON.stringify({
          schemaVersion: 1,
          pdfVersion: 1,
          deliveryStatus,
          ...(detail ? { deliveryDetail: detail.slice(0, 160) } : {}),
          project: irrigationProjectForPdf,
        }),
        irrigationProjectEventId,
      ).run()
    } catch (error) {
      console.error('Irrigation project delivery status update failed:', error instanceof Error ? error.message : 'unknown')
    }
  }

  // Push is best-effort and only runs after the order has been committed to D1.
  await dispatchManagerPush(env, 'order', orderNumber)

  // Email is best-effort: a mail-provider outage must not fail a saved order.
  if (env.RESEND_API_KEY && env.EMAIL_FROM) {
    const itemsHtml = orderItems.map((item) => {
      const imageCell = item.imageUrl
        ? '<td style="width:76px;padding:8px;border-bottom:1px solid #e5e7eb;vertical-align:middle"><img src="' + escapeHtml(resizeSanityImageForDisplay(item.imageUrl, 160, 75)) + '" alt="' + escapeHtml(item.name) + '" width="64" style="display:block;width:64px;height:64px;object-fit:contain;border:0;border-radius:6px" /></td>'
        : '<td style="width:76px;padding:8px;border-bottom:1px solid #e5e7eb;vertical-align:middle;color:#9ca3af;font-size:11px">Няма снимка</td>'
      return '<tr>' + imageCell + '<td style="padding:8px;border-bottom:1px solid #e5e7eb;vertical-align:middle">' +
        escapeHtml(item.name) + (item.sku ? '<br><small>SKU: ' + escapeHtml(item.sku) + '</small>' : '') +
        '</td><td style="padding:8px;text-align:center;border-bottom:1px solid #e5e7eb;vertical-align:middle">' +
        item.qty + '</td><td style="padding:8px;text-align:right;border-bottom:1px solid #e5e7eb;vertical-align:middle;white-space:nowrap">' +
        (item.price * item.qty).toFixed(2) + ' €</td></tr>'
    }).join('')
    const detailsHtml = '<p><strong>Номер на поръчката:</strong> ' + escapeHtml(orderNumber) + '</p>' +
      '<p><strong>Клиент:</strong> ' + escapeHtml(customerName) + '<br>' +
      '<strong>Телефон:</strong> ' + escapeHtml(phone) + '<br>' +
      '<strong>Имейл:</strong> ' + escapeHtml(email || 'Не е посочен') + '<br>' +
      '<strong>Получаване:</strong> ' + escapeHtml(deliveryMethodLabel) + '<br>' +
      '<strong>Начин на плащане:</strong> ' + escapeHtml(paymentMethodInput === 'bank_transfer' ? 'Банков превод' : 'Плащане в магазина') + '<br>' +
      '<strong>Населено място:</strong> ' + escapeHtml(deliveryMethodInput === 'pickup' ? 'Самовземане от магазин' : city) + '<br>' +
      '<strong>Адрес:</strong> ' + escapeHtml(deliveryMethodInput === 'pickup' ? 'Не е приложимо' : address) + '</p>' +
      (comment ? '<p><strong>Коментар:</strong> ' + escapeHtml(comment) + '</p>' : '') +
      '<table role="presentation" style="width:100%;border-collapse:collapse"><thead><tr><th style="width:76px;padding:8px"></th><th style="text-align:left;padding:8px">Продукт</th><th style="padding:8px">Брой</th><th style="text-align:right;padding:8px">Сума</th></tr></thead><tbody>' +
      itemsHtml + '</tbody></table><p style="text-align:right;font-size:18px"><strong>Стойност на продуктите: ' +
      subtotal.toFixed(2) + ' €</strong></p><p style="text-align:right"><strong>Доставка: ' + (deliveryFee === null ? 'Ще бъде уточнена с Florial' : deliveryFee === 0 ? 'Безплатно' : deliveryFee.toFixed(2) + ' €') + '</strong></p><p style="text-align:right;font-size:18px"><strong>Общо: ' + (grandTotal === null ? 'Ще бъде потвърдено след уточняване на доставката' : grandTotal.toFixed(2) + ' €') + '</strong></p>'

    const sellerEmail = cleanText(env.ORDER_NOTIFICATION_EMAIL, 254)
    const sellerEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sellerEmail)
    const mailTasks: Promise<void>[] = []
    let pdfAttachment: Array<{ filename: string; content: string; type: string }> = []
    try {
      const pdfBytes = await createProformaPdf({
        order_number: orderNumber,
        customer_name: customerName,
        phone,
        email: email || null,
        city,
        address: address || null,
        items: orderItems,
        subtotal,
        delivery_method: deliveryMethodLabel,
        delivery_fee: deliveryFee,
        total: grandTotal,
        created_at: String(order.created_at),
        payment_method: paymentMethodInput,
        currency: 'EUR',
      }, env.PROFORMA_FONT_URL)
      pdfAttachment = [{
        filename: 'Florial-' + orderNumber + '-proforma.pdf',
        content: toBase64(pdfBytes),
        type: 'application/pdf',
      }]
    } catch (error) {
      console.error('Proforma PDF generation failed; sending email without attachment:', error)
    }
    let ownerProjectAttachment: Array<{ filename: string; content: string; type: string }> = []
    let ownerProjectPdfError: string | null = null
    if (irrigationProjectForPdf && !pdfAttachment.length) ownerProjectPdfError = 'order_proforma_pdf_generation_failed'
    if (irrigationProjectForPdf && irrigationProjectEventId && sellerEmailValid) {
      try {
        const projectPdf = await createIrrigationProjectPdf(irrigationProjectForPdf as any, orderNumber, String(order.created_at), env.PROFORMA_FONT_URL)
        ownerProjectAttachment = [{ filename: 'Florial-' + orderNumber + '-irrigation-project.pdf', content: toBase64(projectPdf), type: 'application/pdf' }]
      } catch (error) {
        ownerProjectPdfError = error instanceof Error ? error.message : 'unknown'
        console.error('Irrigation project PDF generation failed:', ownerProjectPdfError)
      }
    }
    const ownerAttachments = [...pdfAttachment, ...ownerProjectAttachment]
    const ownerProjectMailNote = irrigationProjectForPdf
      ? (pdfAttachment.length && ownerProjectAttachment.length
        ? '<p>Към писмото са приложени два отделни PDF файла: документът за поръчката и предварителният инженерен проект за поливане. Проектът очаква одобрение от Florial.</p>'
        : '<p><strong>Внимание:</strong> Не всички PDF документи бяха генерирани. Проверете поръчката в Manager и не изпращайте схемата на клиента, преди да прегледате пълния проект.</p>')
      : ''
    let ownerMailTask: Promise<void> | null = null
    if (sellerEmailValid) {
      ownerMailTask = sendOrderEmail(
        env.RESEND_API_KEY, env.EMAIL_FROM, sellerEmail,
        'Нова поръчка ' + orderNumber + ' — Florial',
        '<h1>Получена е нова поръчка</h1>' + detailsHtml + ownerProjectMailNote,
        ownerAttachments, 'florial-order-owner-' + orderId,
      )
      mailTasks.push(ownerMailTask)
    }
    let customerMailTask: Promise<void> | null = null
    if (email) {
      customerMailTask = sendOrderEmail(
        env.RESEND_API_KEY,
        env.EMAIL_FROM,
        email,
        'Потвърждение на поръчка ' + orderNumber + ' — Florial',
        '<h1>Благодарим ви за поръчката!</h1>' + (paymentMethodInput === 'bank_transfer' ? '<p><strong>Важно:</strong> Поръчката все още не е потвърдена. Първо ще проверим наличностите и ще потвърдим окончателната сума. Моля, изчакайте потвърждение от екипа на Florial, преди да извършите банковия превод. Прикачената проформа е предварителна.</p>' : '<p>Получихме вашата заявка. Екипът на Florial ще се свърже с вас за потвърждение.</p>') + '<p>Прикачили сме проформа за вашата поръчка, ако генерирането е успешно.</p>' + detailsHtml,
        pdfAttachment,
      )
      mailTasks.push(customerMailTask)
    }
    const mailResults = await Promise.allSettled(mailTasks)
    for (const result of mailResults) {
      if (result.status === 'rejected') console.error('Order email failed:', result.reason)
    }

    if (irrigationProjectForPdf && irrigationProjectEventId) {
      if (!sellerEmailValid) await updateIrrigationProjectDelivery('owner_email_not_configured')
      else if (ownerProjectPdfError) await updateIrrigationProjectDelivery('failed', ownerProjectPdfError)
      else {
        const ownerMailIndex = ownerMailTask ? mailTasks.indexOf(ownerMailTask) : -1
        const ownerMailResult = ownerMailIndex >= 0 ? mailResults[ownerMailIndex] : null
        if (ownerMailResult?.status === 'fulfilled') await updateIrrigationProjectDelivery('sent')
        else {
          const detail = ownerMailResult?.status === 'rejected' && ownerMailResult.reason instanceof Error ? ownerMailResult.reason.message : 'owner_email_delivery_failed'
          await updateIrrigationProjectDelivery('failed', detail)
        }
      }
    }
  } else if (irrigationProjectForPdf) {
    await updateIrrigationProjectDelivery('email_not_configured')
  }

  return json({
    orderNumber,
    analyticsPurchase: {
      value: subtotal,
      ...(deliveryFee !== null ? { shipping: deliveryFee } : {}),
      currency: 'EUR',
      items: orderItems.map((item, index) => ({
        item_id: requestedItems[index].productId,
        item_name: item.name,
        item_category: item.catalog === 'plants' ? 'plants' : 'irrigation_equipment',
        ...(item.variantName ? { item_variant: item.variantName } : {}),
        price: item.price,
        quantity: item.qty,
      })),
    },
  }, 201)
}


// Keep unexpected runtime failures in the checkout API contract as JSON.
// This also gives support a safe request identifier without exposing internals.
export const onRequestPost = async (context: { request: Request; env: RuntimeEnv }) => {
  const requestId = crypto.randomUUID()
  try {
    const originError = checkSameOriginPublicPost(context.request)
    if (originError) return originError
    const rateLimitResponse = await enforcePublicRateLimit(context.request, context.env.DB, { scope: 'orders', limit: 5, periodSeconds: 900 })
    if (rateLimitResponse) return rateLimitResponse
    const boundedBody = await readBoundedRequestBody(context.request, 65536)
    if (boundedBody.response) return boundedBody.response
    return await handleOrderPost({ env: context.env, bodyText: boundedBody.text })
  } catch (error) {
    console.error('Unhandled POST /api/orders exception:', {
      requestId,
      message: error instanceof Error ? error.message.slice(0, 300) : 'unknown',
    })
    return json({
      error: 'Възникна техническа грешка при обработката на поръчката. Моля, опитайте отново.',
      requestId,
    }, 500)
  }
}
