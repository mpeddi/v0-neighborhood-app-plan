import { MockAdmin } from "./mock-admin"

const controls = [
  {
    title: "Approved before they arrive",
    body: "You add each resident's email and link it to a home address. They sign in already matched, with no strangers and no guessing.",
  },
  {
    title: "Moderated by you",
    body: "Comments stay private to their author until you approve them. Reject anything that does not belong.",
  },
  {
    title: "Accountable",
    body: "Admin changes are written to an audit log, so you can see who changed what and when.",
  },
] as const

export function AdminSection() {
  return (
    <section id="admin" className="scroll-mt-20 bg-primary py-20 text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-balance sm:text-4xl">You decide who gets in.</h2>
          <p className="mt-3 text-lg leading-relaxed text-primary-foreground/85 text-pretty">
            Built for the volunteer who keeps a neighborhood running. The admin tools are small on purpose, so they fit
            into a few minutes a week.
          </p>
        </div>

        <MockAdmin />

        <ul className="grid gap-8 md:grid-cols-3">
          {controls.map((control) => (
            <li key={control.title} className="flex flex-col gap-2 border-t-2 border-primary-foreground/40 pt-4">
              <h3 className="text-lg font-semibold">{control.title}</h3>
              <p className="leading-relaxed text-primary-foreground/85 text-pretty">{control.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
