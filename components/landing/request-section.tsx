import { RequestForm } from "./request-form"

const steps = [
  { title: "Tell us about your neighborhood", body: "Share the name, rough size, and who will be the admin." },
  { title: "We set up your streets and addresses", body: "Your homes are loaded and your admin account is ready." },
  { title: "Invite your neighbors", body: "Add resident emails. Each person signs in already linked to their home." },
] as const

export function RequestSection() {
  return (
    <section id="request" className="mx-auto grid max-w-6xl scroll-mt-20 gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="flex flex-col gap-6">
        <h2 className="text-3xl font-bold text-foreground text-balance sm:text-4xl">
          Want one for your neighborhood?
        </h2>
        <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
          Leave your details and we will reach out to talk through what your neighborhood needs.
        </p>

        <ol className="flex flex-col gap-5">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                {index + 1}
              </span>
              <div>
                <p className="font-semibold text-foreground">{step.title}</p>
                <p className="text-muted-foreground text-pretty">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <RequestForm />
    </section>
  )
}
