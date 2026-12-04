import { FeatureSection } from "./feature-section"
import { MockCalendar } from "./mock-calendar"
import { MockClubs } from "./mock-clubs"
import { MockCommunity } from "./mock-community"
import { MockDirectory } from "./mock-directory"

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 border-y border-border bg-muted/40 py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-foreground text-balance sm:text-4xl">
            Everything a street needs, in one place.
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground text-pretty">
            Replace the group chat, the flyers on the mailbox, and the spreadsheet of phone numbers. These are real
            screens from the app neighbors use today (sample names shown).
          </p>
        </div>

        <FeatureSection
          label="Calendar"
          title="One calendar the whole street checks."
          description="Block parties, plow reminders, and board meetings stop getting lost in message threads."
          points={[
            "Neighbors add their own events",
            "Categories separate social plans from official notices",
            "Everyone sees the same dates",
          ]}
        >
          <MockCalendar />
        </FeatureSection>

        <FeatureSection
          reverse
          label="Directory"
          title="Know who lives where."
          description="A resident directory organized by home address, visible only to verified neighbors."
          points={[
            "Each household is tied to its address",
            "Contact details stay inside the neighborhood",
            "New owners are matched to their home by the admin",
          ]}
        >
          <MockDirectory />
        </FeatureSection>

        <FeatureSection
          label="Clubs"
          title="A place for every interest."
          description="Garden swaps, dog walks, and book nights each get their own space to post and plan."
          points={["Anyone can start a club", "Members post updates and discuss", "Join or leave in one tap"]}
        >
          <MockClubs />
        </FeatureSection>

        <FeatureSection
          reverse
          label="Community board"
          title="Give, ask, and help your neighbors."
          description="Free items, requests for a hand, and charitable drives live on a board everyone can browse."
          points={[
            "Giveaways with available and claimed status",
            "Help requests that neighbors can answer",
            "Comments are reviewed by an admin before they are public",
          ]}
        >
          <MockCommunity />
        </FeatureSection>
      </div>
    </section>
  )
}
