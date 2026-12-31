import type { ContactData } from "../types";
import { formatDate } from "../utils/format";

type DocumentPreviewProps = {
    issuer: ContactData;
    client: ContactData;
    issueDate: string;
    validUntil: string;
}

export default function DocumentPreview({ issuer, client, issueDate, validUntil }: DocumentPreviewProps) {

  return (
    <div className="flex flex-col gap-3 md:sticky md:top-6">
        <h2 className="title-app">VISTA PREVIA</h2>
        <p className="subtitle-app">Tamaño carta · 8.5 × 11 in</p>
        <div className="w-full overflow-hidden rounded-md bg-white shadow-lg md:aspect-8.5/11">
        <div className="h-1.5 bg-blue-400"></div>
            <article className="flex flex-col gap-5 p-4 md:gap-8 md:p-6">
                <header className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                        <div className="bg-blue-500 w-10 h-10 shrink-0 rounded-t-xl rounded-br-xl
                                flex items-center justify-center text-white text-2xl font-bold">C
                        </div>
                        <p className="truncate text-xl font-bold md:text-2xl">CotizaMX</p>
                    </div>
                    <div className="shrink-0 text-right">
                        <p className="text-sm text-gray-500">Cotizacion</p>
                        <p className="text-blue-500 text-sm">COT-2025-018</p>
                    </div>
                </header>
                <section className="flex items-center justify-between gap-4">
                    <div>
                        <p className="preview-date">Fecha de emision</p>
                        <p className="text-sm">{formatDate(issueDate)}</p>
                    </div>
                    <div className="text-right">
                        <p className="preview-date">Valida hasta</p>
                        <p className="text-sm">{formatDate(validUntil)}</p>
                    </div>
                </section>
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="min-w-0">
                        <h3 className="text-sm font-bold">Emitido por:</h3>
                        <p className="info-title-issue">{issuer.name}</p>
                        <p className="info-subtitle-issue">RFC: 
                            <span>{issuer.rfc}</span>
                        </p>
                        <p className="info-subtitle-issue">{issuer.email}</p>
                        <p className="info-subtitle-issue">{issuer.phone}</p>
                        <p className="info-subtitle-issue">{issuer.address}</p>
                    </div>
                    <div className="min-w-0 sm:text-right">
                        <h3 className="text-sm font-bold">Para:</h3>
                        <p className="info-title-issue">{client.name}</p>
                        <p className="info-subtitle-issue">RFC:  
                            <span>{client.rfc}</span>
                        </p>
                        <p className="info-subtitle-issue">{client.email}</p>
                        <p className="info-subtitle-issue">{client.phone}</p>
                        <p className="info-subtitle-issue">{client.address}</p>
                    </div>
                </section>
                <section className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-blue-100">
                            <tr>
                                <th className="table-header text-left">CONCEPTO</th>
                                <th className="table-header text-right whitespace-nowrap">CANT</th>
                                <th className="table-header text-right whitespace-nowrap">PRECIO</th>
                                <th className="table-header text-right whitespace-nowrap">IMPORTE</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-300">
                                <td className="table-cell text-left">Servicio de consultoria</td>
                                <td className="table-cell text-right whitespace-nowrap">4</td>
                                <td className="table-cell text-right whitespace-nowrap">$100</td>
                                <td className="table-cell text-right whitespace-nowrap">$400</td>
                            </tr>
                        </tbody>
                    </table>
                </section>
                <footer className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="sm:w-1/2">
                        <p className="text-xs">Gracias por considerar mi trabajo</p>
                        <p className="block text-xs"> Esta cotización tiene una vigencia de 14 días naturales.</p>
                    </div>
                    <div className="flex w-full flex-col gap-2 sm:w-1/2">
                        <div className="flex items-center justify-between">
                            <p className="text-xs text-gray-700 font-bold">Subtotal:</p>
                            <p className="text-xs"> $400</p>
                        </div>
                        <div className="flex items-center justify-between">
                            <p className="text-xs text-gray-700 font-bold">IVA (16%):</p>
                            <p className="text-xs"> $64</p>
                        </div>
                        <div className="flex w-full items-center justify-between rounded-md bg-blue-400 px-3 py-3">
                            <p className="text-lg font-bold text-white md:text-xl">Total:</p>
                            <p className="text-sm font-bold text-white">$464,000.00</p>
                        </div>
                    </div>
                </footer>
            </article>
        </div>
    </div>
  )
}
