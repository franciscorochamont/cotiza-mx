import { File } from "lucide-react";
import Header from "./components/Header";
import ContactForm from "./components/ContactForm";
import DateField from "./components/DateField";

function App() {

    return (
        <>
            <Header />
            <main className="app-container py-10 grid grid-cols-1 md:grid-cols-2">
                {/* FORMULARIO DEL DOCUMENTO */}
                <div className="flex flex-col items-start gap-8">
                    <div className="flex flex-col items-start gap-2">
                        <div className="flex items-center gap-2">
                            <File className="text-blue-500" size={20}/>
                            <p className="font-space-grotesk text-lg text-blue-500">Documento Nuevo</p>
                        </div>
                        <div>
                            <h1 className="font-space-grotesk text-4xl font-black">Arma tu cotización</h1>
                            <p className="font-space-grotesk text-lg text-gray-500">Completa los datos y revisa el documento antes de compartirlo.</p>
                        </div>
                    </div>
                    <form className="w-full flex flex-col gap-4">
                        <ContactForm
                            id="01"
                            title="Emisor"
                        />
                        <ContactForm
                            id="02"
                            title="Cliente"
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
                                />
                                <DateField 
                                    id="validUntil"
                                    label="Vigencia hasta"
                                />
                            </div>
                        </fieldset>
                    </form>
                </div>
                {/* PREVIEW DEL DOCUMENTO */}
            </main>
        </>
    )
}

export default App
