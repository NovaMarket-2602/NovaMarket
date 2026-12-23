const escapar = (valor) =>
    String(valor ?? "").replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caracter]);

const moneda = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS"
});

function urlImagen(archivo, baseUrl) {
    const origen = process.env.EMAIL_ASSETS_URL || baseUrl;
    const url = new URL("/email/" + archivo, origen);

    if (url.protocol !== "https:") {
        throw new Error("URL HTTPS requerida para imagenes");
    }

    return escapar(url.href);
}

function plantilla({ titulo, contenido, boton, ruta, baseUrl }) {
    const destino = escapar(new URL(ruta, baseUrl).href);
    const header = urlImagen("header-oscuro.png", baseUrl);

    return `<!DOCTYPE html>
<html lang="es-AR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapar(titulo)}</title>
</head>
<body style="margin:0;background:#F3F5FC;font-family:Arial,sans-serif;color:#303846;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
        <tr>
            <td align="center" style="padding:24px 12px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
                    style="max-width:600px;background:#FFFFFF;border-radius:12px;">
                    <tr>
                        <td style="background:#14213D;text-align:center;">
                            <img src="${header}" alt="NovaMarket"
                                width="600"
                                style="display:block;width:100%;max-width:600px;height:auto;border:0;">
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:28px;line-height:1.6;">
                            <h1 style="font-size:24px;color:#14213D;">
                                ${escapar(titulo)}
                            </h1>

                            ${contenido}

                            <p style="text-align:center;margin:32px 0;">
                                <a href="${destino}"
                                    style="background:#2864F0;color:#FFFFFF;padding:14px 24px;border-radius:8px;text-decoration:none;font-weight:bold;display:inline-block;">
                                    ${escapar(boton)}
                                </a>
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td style="background:#F3F5FC;padding:24px;text-align:center;font-size:13px;">
                            <strong>NovaMarket</strong><br>
                            Tu mundo tecnológico en un solo lugar.
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;
}

function bienvenida(usuario, baseUrl) {
    const titulo = usuario.name?.trim()
        ? `¡Te damos la bienvenida, ${usuario.name}!`
        : "¡Te damos la bienvenida a NovaMarket!";

    return {
        subject: "¡Te damos la bienvenida a NovaMarket! Tu cuenta está lista",
        html: plantilla({
            titulo,
            contenido: `
                <p>Tu cuenta ya está lista.</p>
                <p>Descubrí tecnología de calidad, variedad de marcas
                y todo el equipamiento que necesitás para trabajar,
                estudiar y jugar.</p>
                <p>Elegí con confianza.</p>
                <p style="font-size:13px;">
                    ¿No creaste esta cuenta? Ignorá este mensaje.
                </p>`,
            boton: "Explorar productos",
            ruta: "/productos",
            baseUrl
        })
    };
}

function confirmacionPedido(usuario, pedido, items, baseUrl) {
    const filas = items.map(item => `
        <tr>
            <td style="padding:10px;border-bottom:1px solid #DDDDDD;">
                ${escapar(item.product_name || "Producto")}
            </td>
            <td style="padding:10px;text-align:center;border-bottom:1px solid #DDDDDD;">
                ${escapar(item.quantity)}
            </td>
            <td style="padding:10px;text-align:right;border-bottom:1px solid #DDDDDD;">
                ${moneda.format(Number(item.unit_price))}
            </td>
        </tr>`).join("");

    const fecha = new Date(pedido.created_at).toLocaleString("es-AR", {
        timeZone: "America/Argentina/Buenos_Aires", hour12: false
    });

    return {
        subject: `NovaMarket - Confirmación del pedido #${pedido.id}`,
        html: plantilla({
            titulo: usuario.name?.trim()
                ? `¡Gracias por tu compra, ${usuario.name}!`
                : "¡Gracias por tu compra!",
            contenido: `
                <p style="text-align:center;">
                    <img src="${urlImagen("compra-exitosa.png", baseUrl)}"
                        alt="Pedido recibido" width="120"
                        style="width:120px;height:auto;border:0;">
                </p>
                <p>Recibimos tu pedido. Acá está tu comprobante.</p>
                <p><strong>Pedido:</strong> #${escapar(pedido.id)}<br>
                <strong>Fecha:</strong> ${escapar(fecha)}<br>
                <strong>Estado:</strong> Pedido recibido</p>

                <table width="100%" cellspacing="0" cellpadding="0">
                    <thead style="background:#F3F5FC;">
                        <tr>
                            <th style="padding:10px;">Producto</th>
                            <th>Cant.</th>
                            <th>Precio unitario</th>
                        </tr>
                    </thead>
                    <tbody>${filas}</tbody>
                </table>

                <p style="text-align:right;font-size:20px;">
                    <strong>Total: ${moneda.format(Number(pedido.total))}</strong>
                </p>
                <p style="font-size:13px;">
                    Compra simulada. No se realizó ningún cobro real.
                </p>`,
            boton: "Ver mi pedido",
            ruta: "/mis-pedidos",
            baseUrl
        })
    };
}

module.exports = { bienvenida, confirmacionPedido };
