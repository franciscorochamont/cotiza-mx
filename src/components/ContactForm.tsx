import type { ChangeEvent } from "react";
import type { ContactData } from "../types";

type ContactFormProps = {
    title: 'Emisor' | 'Cliente';
    id: string;
    value: ContactData
    onFieldChange: (field: keyof ContactData, value: string) => void;
}

export default function ContactForm({ title, id, value,onFieldChange } : ContactFormProps) {

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        onFieldChange(e.target.name as keyof ContactData, e.target.value)
    }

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
                    name="name"
                    className="form-input"
                    onChange={handleChange}
                    value={value.name}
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
                    name="rfc"
                    className="form-input"
                    onChange={handleChange}
                    value={value.rfc}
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
                    name="email"
                    className="form-input"
                    onChange={handleChange}
                    value={value.email}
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
                    name="phone"
                    className="form-input"
                    onChange={handleChange}
                    value={value.phone}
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
                    name="address"
                    className="form-input"
                    onChange={handleChange}
                    value={value.address}
                />
            </div>
        </fieldset>
    );
}
