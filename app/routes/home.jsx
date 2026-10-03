import Homeslider from "../components/homeslider";
import Topics from "../components/topics";
import Slider from "../components/slider";
import Past from "../components/pastconference";
import RegistrationForm from "../components/registration";
import PaperUploadCta from "../components/paper-cta";
import Tickets from "../components/tickets";
import Venue from "../components/venus";
import Committie from "../components/commettie";
import Deadlines from "../components/deadline"
import Keynote from "../components/keynote"
import Program from "../components/program"
import PresentationTemplates from "../components/presentation-templates"
import PresentationUpload from "../components/presentation-upload"



export function meta() {
  return [
    { title: "WRT2026 Conference - Uzhhorod, Ukraine" },
    { name: "description", content: "WRT2026 - Welding and Related Technologies Conference 2026, organized by E.O.Paton Electric Welding Institute of the National Academy of Sciences of Ukraine" },
  ];
}

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// The password is generated per registration inside the action — held at module
// scope it would be created once at server start and shared by every registrant.
async function addRegistation(formData, hashedPassword) {
    return await prisma.registration.create({
        data: {
            author: formData.get('author'),
            co_authors: formData.get('co_authors'),
            abstract_title: formData.get('abstract_title'),
            abstract: formData.get('abstract'),
            institutions: formData.get('institutions'),
            type: formData.get('p_type'),
            reg_category: formData.get('category'),
            topic: formData.get('topic'),
            email: formData.get('email'),
            orcidId: formData.get('orcidId'),
            password: hashedPassword,
            paid: false
        },
        select: { id: true }
    });
}

async function verifyTurnstile(token, request) {
    const body = new URLSearchParams({
        secret: process.env.TURNSTILE_SECRET_KEY ?? "",
        response: token ?? "",
    });
    const ip = request.headers.get("CF-Connecting-IP") ?? request.headers.get("X-Forwarded-For")?.split(",")[0].trim();
    if (ip) body.append("remoteip", ip);

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const outcome = await res.json();
    return outcome.success === true;
}

export async function action({ request }) {
    const formData = await request.formData();

    try {
        if (!(await verifyTurnstile(formData.get("cf-turnstile-response"), request))) {
            return { errors: "Security check failed. Please try again." };
        }
    } catch (error) {
        console.log("Turnstile verification error", error);
        return { errors: "Security check could not be verified. Please try again." };
    }
    formData.delete("cf-turnstile-response");
    const expenseData = Object.fromEntries(formData);
    const { validateInput } = await import("../data/validation.server");
    const { createInvoice } = await import("../data/zoho.server");
    const { sendEmail } = await import("../data/email.server");
    const { AddToDoc } = await import("../data/google.server");
    const { SaveToTable } = await import("../data/sheets.server");
    const { hashPassword, generatePassword } = await import("../data/password.server.js");

    // One fresh password per submission, emailed to this registrant only.
    const plainPassword = generatePassword();

    let docStatus;
    let invoiceStatus;
    let emailStatus;
    let registrationId;

    // These registrations carry no abstract, so there is nothing to publish to
    // the abstracts Google Doc — they skip it and go straight to the invoice.
    // Online viewing and the accompanying person / visitor category (201) both
    // submit no paper.
    const isOnlineViewing = formData.get('online_viewing') === 'yes';
    const isVisitor = String(formData.get('category')) === '201';
    const skipDoc = isOnlineViewing || isVisitor;



    try {
            console.log("starting validation")
            validateInput(Object.fromEntries(formData))
        } catch (error) {
            console.log("Validation errors", error)
            return { errors: error };
        }

        try {
            console.log("Starting registration");
            const getId = await addRegistation(formData, await hashPassword(plainPassword));
            registrationId = getId.id;
            console.log("registrationId", getId.id);
        } catch (error) {
            console.log("Registraation error", error);
            return { errors: error };
        }

        try {
            if (!skipDoc) {
                const doc = await AddToDoc(formData);
                console.log("Doc Status", doc)
                docStatus = doc;
            }

        } catch (error) {
            console.log("Document error", error)
            return false;
        }

        try {
            if (skipDoc || docStatus?.data.ok) {
                console.log("Starting creating invoice");
                const invoice = await createInvoice(formData, registrationId);
                console.log("invoiceStatus", invoice)
                invoiceStatus = invoice;

            }
        } catch (error) {
            console.log("Invoice error", error)
            return { errors: error };
        }

        try {
            if (invoiceStatus?.ok) {
                console.log("registrationId", registrationId);
                console.log("Starting sending email");
                const email = sendEmail(formData, registrationId, plainPassword);
                console.log("Email", email)
            }
        } catch (error) {
            console.log("Email error", error)
            return { errors: error };
        }

        try {
            if (invoiceStatus?.ok) {
                const sheet = await SaveToTable(formData, registrationId)
                console.log("Save status", sheet);
            }
        } catch (error) {
            console.log("Save sheet error", error);
            return { errors: error };
        }


    //
    // Save to MySQL via Prisma
    /*await prisma.ContactForm.create({
        data: { name, email, country, phone_number }
    });*/

    return { success: true };
}

export default function Home() {

  const photos = [
      { src: "../../assets/img/conference/DSC_0789-1-1024x683.jpeg", alt: "Beach sunset" },
      { src: "../../assets/img/conference/DSC_0697-1-1024x683.jpeg", alt: "Beach sunset" },
      { src: "../../assets/img/conference/DSC_0777-1-1024x683.jpeg", alt: "Beach sunset" },
      { src: "../../assets/img/conference/DSC_0681-1-1024x683.jpeg", alt: "Beach sunset" },
      { src: "../../assets/img/conference/DSC_0659-1-1024x683.jpeg", alt: "Beach sunset" },
      { src: "../../assets/img/conference/DSC_0627-1-1024x683.jpeg", alt: "Beach sunset" },
      { src: "../../assets/img/conference/DSC_0611-1-1024x683.jpeg", alt: "Beach sunset" },
      { src: "../../assets/img/conference/DSC_0442-1-1024x644.jpeg", alt: "Beach sunset" },
      { src: "../../assets/img/conference/DSC_0391-1-1024x683.jpeg", alt: "Beach sunset" },
      { src: "../../assets/img/conference/DSC_0365-1-1024x683.jpeg", alt: "Beach sunset" },
      { src: "../../assets/img/conference/DSC_0353-1-1024x683.jpeg", alt: "Beach sunset" },
      { src: "../../assets/img/conference/DSC_0347-1-1024x683.jpeg", alt: "Beach sunset" },
      { src: "../../assets/img/conference/DSC_0328-1-1024x683.jpeg", alt: "Beach sunset" },
      { src: "../../assets/img/conference/DSC_0324-1-1024x683.jpeg", alt: "Beach sunset" },
      { src: "../../assets/img/conference/DSC_0229-1-1024x832.jpeg", alt: "WRT2024" }
  ]
  return (
      <>
        <Homeslider />
        <Topics />
        <Keynote />
        <Program />
        <PresentationTemplates />
        <PresentationUpload />
        <Slider photos={photos}/>
        <Committie />
        <Past />
        <Deadlines />
        <Venue />
        <Tickets />
        <RegistrationForm />
        <PaperUploadCta />
      </>
  )
}



