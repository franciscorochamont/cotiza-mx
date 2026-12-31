import { useState } from "react";
import type { ContactData } from "../types";

export default function useQuote() {

    const emptyContact: ContactData = {
        name: '', rfc: '', email: '', phone: '', address: ''
    }

    // Estado para Emisor
    const [issuer, setIssuer] = useState(emptyContact)
    // Estado para Cliente
    const [client, setClient] = useState(emptyContact)
    // Estado para la Fecha de Emision
    const [issueDate, setIssueDate] = useState<string>("")

    // Estado para la Fecha de Vencimiento
    const [validUntil, setValidUntil] = useState<string>("")

    /* Actualizar el estado del emisor*/
    /* FIELD: Campo a actualizar*/
    /* [field]: valor de la variable Ejemplo: [name]: 'Juan */
    /* VALUE: Valor a actualizar*/
    const updateIssuer = (field: keyof ContactData, value: string) => {
        setIssuer((prev) => ({
            ...prev,
            [field]: value
        }))
    }

    const updateClient = (field: keyof ContactData, value: string) => {
        setClient((prev) => ({
            ...prev,
            [field]: value
        }))
    }

    const updateIssueDate = (value: string) => {
        setIssueDate(value)
    }

    const updateValidUntil = (value: string) => {
        setValidUntil(value)
    }
    
 
    return {
        issuer,
        client,
        issueDate,
        validUntil,
        updateIssuer,
        updateClient,
        updateIssueDate,
        updateValidUntil
    }
}

