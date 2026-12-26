
type ContactFormProps = {
    title: 'Emisor' | 'Cliente';
    id: string;
}

export default function ContactForm({ title, id } : ContactFormProps) {
    return (
        <fieldset
            className="grid grid-cols-1 md:grid-cols-2 gap-2
                w-full border border-blue-700 rounded-md p-5 bg-blue-100"
        >
            <legend className="col-span-full flex items-center gap-2">
                <p className="text-sm text-blue-500 font-bold">{id}</p>
                <h2 className="text-xl font-bold">
                    {title}
                </h2>
            </legend>
            <div className="flex flex-col gap-1">
                <label
                    htmlFor={`${id}-name`}
                    className="form-label"
                >
                    Nombre o razón social
                </label>
                <input
                    type="text"
                    id={`${id}-name`}
                    className="form-input"
                />
            </div>
            <div className="flex flex-col gap-1">
                <label
                    htmlFor={`${id}-rfc`}
                    className="form-label"
                >
                    RFC
                </label>
                <input
                    type="text"
                    id={`${id}-rfc`}
                    className="form-input"
                />
            </div>
            <div className="flex flex-col gap-1">
                <label
                    htmlFor={`${id}-email`}
                    className="form-label"
                >
                    Correo electrónico
                </label>
                <input
                    type="email"
                    id={`${id}-email`}
                    className="form-input"
                />
            </div>
            <div className="flex flex-col gap-1">
                <label
                    htmlFor={`${id}-phone`}
                    className="form-label"
                >
                    Teléfono
                </label>
                <input
                    type="tel"
                    id={`${id}-phone`}
                    className="form-input"
                />
            </div>
            <div className="flex flex-col gap-1 col-span-full">
                <label
                    htmlFor={`${id}-address`}
                    className="form-label"
                >
                    Domicilio
                </label>
                <input
                    type="text"
                    id={`${id}-address`}
                    className="form-input"
                />
            </div>
        </fieldset>
    );
}
