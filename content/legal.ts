import { cents, formatPhone, plan, price, site } from "./site";

/**
 * The privacy policy and the terms of service.
 *
 * Both are drafts written from what the site does and what the product pages promise.
 * Have a lawyer read them before the first paying customer, and check the parts marked
 * CONFIRM in the README against the answering platform you resell.
 *
 * Prices, minutes and trial length come from `plan` in site.ts, so they always match the pages.
 */

/** A paragraph, or a list of bullet points. */
export type LegalBlock = string | string[];
export type LegalSection = { heading: string; blocks: LegalBlock[] };
export type LegalDoc = {
  path: string;
  title: string;
  description: string;
  heading: string;
  lead: string;
  sections: LegalSection[];
};

const company = site.legalEntity ?? site.fullName;
const phone = site.phone ? formatPhone(site.phone) : null;
const reach = [site.supportEmail, phone].filter(Boolean).join(" or ");

export const privacy: LegalDoc = {
  path: "/privacy",
  title: "Privacy policy",
  description: `What information ${site.fullName} collects through its website and its answering service, how it is used, and the choices you have.`,
  heading: "Privacy policy",
  lead: `This policy explains what information ${site.fullName} collects, how we use it and the choices you have. It covers this website and the ${site.name} answering service.`,
  sections: [
    {
      heading: "Who we are",
      blocks: [
        `${company} (“${site.name}”, “we”) provides an AI answering service for trade and service businesses. Questions about this policy can go to ${reach}.`,
      ],
    },
    {
      heading: "Information we collect",
      blocks: [
        [
          "When you request a trial or contact us: your name, business name, trade, phone number and email address, and anything else you choose to tell us.",
          "When you become a customer: what the assistant needs to answer your calls, such as your services, service area, hours, on-call numbers and what you treat as an emergency, and your billing details. Card payments are handled by a payment processor. We do not store full card numbers.",
          "When the assistant answers a call for a customer: the caller’s phone number, what the caller says, including details such as their name, address and the reason for the call, and a recording and transcript of the call.",
          "When you visit this website: the technical information any web server receives, such as your IP address, your browser type and the pages requested. This website does not use advertising cookies or third-party analytics.",
        ],
      ],
    },
    {
      heading: "How we use it",
      blocks: [
        [
          "To answer your request and set up your trial.",
          "To provide the service: answering calls, transferring emergencies, and sending the customer a text and an email about each call.",
          "To bill for the service.",
          "To keep the service working and secure, fix problems and improve how calls are handled.",
          "To meet our legal obligations.",
        ],
        "We do not sell personal information, and we do not use it for advertising.",
      ],
    },
    {
      heading: "Calls answered for our customers",
      blocks: [
        `When the assistant answers a call to one of our customers, we handle the caller’s information on that customer’s behalf. The call is answered by an automated assistant, which says so at the start. The call is recorded and transcribed, and its details are sent to the customer so they can respond.`,
        `If you called a business that uses ${site.name} and have a question about your information, contact that business first. You can also contact us, and we will pass your request to them.`,
      ],
    },
    {
      heading: "Who we share it with",
      blocks: [
        [
          "Service providers that help us run the website and the service: hosting, telephone and text-message carriers, speech and AI processing, email delivery, payment processing, and Formspree, the form service that delivers trial requests. They may use the information only to provide their services to us.",
          "Our customers: the details, recording and transcript of each call go to the customer whose line was called.",
          "Others when the law requires it, or to protect the rights and safety of our customers, callers or the public.",
          "A new owner, if the business is sold or merged.",
        ],
      ],
    },
    {
      heading: "How long we keep it",
      blocks: [
        "We keep trial requests and account information for as long as we have a relationship with you, and for a reasonable time afterwards. Recordings, transcripts and call details are kept while the customer’s account is open, unless the customer asks us to delete them sooner. We keep what the law requires us to keep, such as billing records.",
      ],
    },
    {
      heading: "Your choices and rights",
      blocks: [
        `You can ask what personal information we hold about you, ask us to correct or delete it, or ask us to stop contacting you. Write to ${site.supportEmail ?? "us"}. Depending on where you live, the law may give you further rights, and we will honor them. We will not treat you differently for making a request.`,
      ],
    },
    {
      heading: "Security",
      blocks: [
        "We use reasonable technical and organizational measures to protect information, including encryption in transit. No system is perfectly secure, so we cannot promise absolute security.",
      ],
    },
    {
      heading: "Children",
      blocks: [
        "The website and the service are for businesses. We do not knowingly collect information from children under 13 through the website.",
      ],
    },
    {
      heading: "Changes to this policy",
      blocks: [
        "If we change this policy, we will post the new version here and update the date above. If a change is significant, we will tell customers by email.",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  path: "/terms",
  title: "Terms of service",
  description: `The terms for using the ${site.fullName} website and answering service: the free trial, the price, cancelling, and what the service does and does not do.`,
  heading: "Terms of service",
  lead: `These terms are the agreement between you and ${company} for using this website and the ${site.name} answering service. Please read them before you start a trial.`,
  sections: [
    {
      heading: "The service",
      blocks: [
        `${site.name} provides an AI assistant that answers the calls you forward to it. It greets callers in your business’s name, takes down their details, transfers the calls you define as emergencies to the number you give us, and sends you a text and an email about each call, with a recording and a transcript. The assistant is automated, and it tells callers so.`,
      ],
    },
    {
      heading: "Free trial",
      blocks: [
        `The service is free for ${plan.trialDays} days, starting on the day we switch on your account. If you cancel before the trial ends, you pay nothing. If you keep the service, billing starts when the trial ends.`,
      ],
    },
    {
      heading: "Price and billing",
      blocks: [
        `The service costs ${price} a month, billed monthly in advance, and includes ${plan.includedMinutes} minutes of calls each month. Calls beyond that are ${cents(plan.overagePerMinute)} a minute, billed after the month in which they are used. Unused minutes do not carry over.`,
        "Prices are in US dollars and do not include taxes, which we add where the law requires. If we change the price, we will give you at least 30 days’ notice by email, and the new price applies from your next billing month after that notice.",
        "If a payment fails we will tell you. We may pause the service if it has not been paid within 10 days.",
      ],
    },
    {
      heading: "Cancelling",
      blocks: [
        `There is no contract term. You can cancel at any time by contacting us at ${reach}. The service runs to the end of the month you have paid for, and you are not billed again. Remember to stop forwarding your phone.`,
      ],
    },
    {
      heading: "Refunds",
      blocks: [
        "We do not refund a month that has already started or minutes that have already been used. If we bill you by mistake, tell us and we will put it right.",
      ],
    },
    {
      heading: "Your phone number",
      blocks: [
        "You keep your own business number. You connect it to the service by forwarding calls, and you can stop at any time by turning forwarding off. Any forwarding number we give you is for use with the service and returns to us when your account closes.",
      ],
    },
    {
      heading: "What we need from you",
      blocks: [
        [
          "Give us accurate information about your business and keep it up to date: your hours, your service area, your on-call numbers and what counts as an emergency.",
          "Approve the greeting and the safety wording the assistant uses. You are responsible for the instructions you give it.",
          "Keep your on-call phone switched on and answered. A transferred call only helps if someone picks up.",
          "Follow the laws that apply to your business, including laws about recording calls and about calling or texting your customers.",
          "Use the service only for your own lawful business. Do not resell it or use it to send spam.",
          "Check your tickets, recordings and transcripts, and tell us promptly if something looks wrong.",
        ],
      ],
    },
    {
      heading: "Call recording",
      blocks: [
        "Calls are recorded and transcribed so that you get an accurate record. Some states require everyone on a call to agree to its being recorded. You are responsible for meeting the rules that apply to your callers. Ask us, and we will add a recording notice to your greeting.",
      ],
    },
    {
      heading: "Emergencies and the limits of the service",
      blocks: [
        `${site.name} is not an emergency service and does not replace 911. It cannot send help. When a caller describes an emergency, the assistant gives the safety wording you approved and tries to transfer the call to the number you set.`,
        "We cannot guarantee that every call will be answered, understood correctly, transferred or delivered to you. Phone networks fail, callers hang up and automated systems make mistakes. Do not rely on the service as your only way of receiving calls where life, health or property is at risk.",
        "The assistant does not give professional, repair or safety advice beyond the wording you approve.",
      ],
    },
    {
      heading: "Your information",
      blocks: [
        "The information about your business and your callers is yours. You give us permission to use it to provide the service to you. How we handle personal information is described in our privacy policy.",
      ],
    },
    {
      heading: "Our service",
      blocks: [
        `The website, the software, the call scripts and the ${site.name} name and logo belong to ${site.name} or its suppliers. We may change and improve the service over time. If a change takes away something important to you, you can cancel.`,
      ],
    },
    {
      heading: "Suspending or ending the service",
      blocks: [
        "We may suspend or close an account that is not paid, that is used to break the law or these terms, or that puts the service or other customers at risk. We will tell you first when we reasonably can. We may stop offering the service with 30 days’ notice, and we will refund any time you have paid for and not received.",
      ],
    },
    {
      heading: "No warranties",
      blocks: [
        "We work to keep the service running and accurate, but we provide it “as is” and “as available”, without warranties of any kind, to the fullest extent the law allows.",
      ],
    },
    {
      heading: "Limit of liability",
      blocks: [
        `To the fullest extent the law allows, ${site.name} is not liable for lost profits, lost jobs, lost business or any indirect or consequential loss, and our total liability for any claim connected with the service is limited to the amount you paid us in the 12 months before the claim arose.`,
      ],
    },
    {
      heading: "Claims caused by your use",
      blocks: [
        "If someone brings a claim against us because of how you used the service, the instructions you gave the assistant, or your breaking these terms or the law, you agree to cover our reasonable costs of dealing with it.",
      ],
    },
    ...(site.governingState
      ? [
          {
            heading: "Governing law",
            blocks: [
              `These terms are governed by the laws of the State of ${site.governingState}, and any dispute will be heard in the courts located there.`,
            ],
          },
        ]
      : []),
    {
      heading: "Changes to these terms",
      blocks: [
        "We may update these terms. We will post the new version here and email customers at least 30 days before a significant change takes effect. If you keep using the service after that, the new terms apply.",
      ],
    },
  ],
};
