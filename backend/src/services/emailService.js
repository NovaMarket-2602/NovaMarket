const {
    bienvenida,
    confirmacionPedido
} = require("./emailTemplates");

async function enviar(tipo, usuario, pedido, items) {
    try {
        const modo = process.env.EMAIL_MODE || "disabled";

        if (modo === "disabled") {
            return { status: "disabled" };
        }

        if (!["preview", "resend"].includes(modo)) {
            throw new Error("Modo de correo invalido");
        }

        const baseUrl = process.env.EMAIL_PUBLIC_URL ||
            process.env.FRONTEND_URL;

        if (!baseUrl || new URL(baseUrl).protocol !== "https:") {
            throw new Error("URL publica HTTPS requerida");
        }

        const mensaje = tipo === "bienvenida"
            ? bienvenida(usuario, baseUrl)
            : confirmacionPedido(usuario, pedido, items, baseUrl);

        if (modo === "preview") {
            console.info("[NovaMarket Email QA]", tipo);
            return { status: "preview" };
        }

        const apiKey = process.env.RESEND_API_KEY;
        const remitente = process.env.EMAIL_FROM;

        if (!apiKey || !remitente || !usuario.email) {
            throw new Error("Configuracion de correo incompleta");
        }

        const response = await fetch(
            "https://api.resend.com/emails",
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    "Content-Type": "application/json",
                    "Idempotency-Key": tipo === "bienvenida"
                        ? `bienvenida-${usuario.id}`
                        : `pedido-${pedido.id}`
                },
                body: JSON.stringify({
                    from: remitente,
                    to: [usuario.email],
                    subject: mensaje.subject,
                    html: mensaje.html
                }),
                signal: AbortSignal.timeout(5000)
            }
        );

        if (!response.ok) {
            throw new Error(`Proveedor HTTP ${response.status}`);
        }

        return { status: "sent" };

    } catch {
        console.warn("[NovaMarket Email] Fallo de envio:", tipo);
        return { status: "failed" };
    }
}

module.exports = {
    enviarBienvenida: usuario =>
        enviar("bienvenida", usuario),

    enviarConfirmacion: (usuario, pedido, items) =>
        enviar("confirmacion", usuario, pedido, items)
};
