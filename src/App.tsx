import { File } from "lucide-react";
import Header from "./components/Header";
import ContactForm from "./components/ContactForm";
import DateField from "./components/DateField";
import DocumentPreview from "./components/DocumentPreview";
import useQuote from "./hooks/useQuote";

function App() {

    const { issuer, client, issueDate, validUntil,
         updateIssuer, updateClient, updateIssueDate, updateValidUntil } = useQuote()

    return (
        <>
            <Header />
            <main className="app-container grid grid-cols-1 gap-10 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
                {/* FORMULARIO DEL DOCUMENTO */}
                <div className="flex flex-col items-start gap-8">
                    <div className="flex flex-col items-start gap-2">
                        <div className="flex items-center gap-2">
                            <File className="text-blue-500" size={20}/>
                            <p className="title-app">Documento Nuevo</p>
                        </div>
                        <div>
                            <h1 className="font-space-grotesk text-4xl font-black">Arma tu cotización</h1>
                            <p className="subtitle-app">Completa los datos y revisa el documento antes de compartirlo.</p>
                        </div>
                    </div>
                    <form className="w-full flex flex-col gap-4">
                        <ContactForm
                            id="01"
                            title="Emisor"
                            value={issuer}
                            onFieldChange={updateIssuer}
                        />
                        <ContactForm
                            id="02"
                            title="Cliente"
                            value={client}
                            onFieldChange={updateClient}
                        />
                        <fieldset 
                            className="border border-blue-700 rounded-md p-5 bg-blue-100
                            "
                        >
                            <legend className="flex items-center gap-2">
                                <p className="text-sm text-blue-500 font-bold">03</p>
                                <h2 className="text-xl font-bold">Detalles de la cotización</h2>
                            </legend>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <DateField 
                                    id="issueDate"
                                    label="Fecha de emisión"
                                    value={issueDate}
                                    onDateChange={updateIssueDate}
                                />
                                <DateField 
                                    id="validUntil"
                                    label="Vigencia hasta"
                                    value={validUntil}
                                    onDateChange={updateValidUntil}
                                />
                            </div>
                        </fieldset>
                    </form>
                </div>
                {/* PREVIEW DEL DOCUMENTO */}
                <DocumentPreview 
                    issuer={issuer}
                    client={client}
                    issueDate={issueDate}
                    validUntil={validUntil}
                />
            </main>
        </>
    )
}

export default App
