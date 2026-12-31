import { PersonGreeting, PersonPhoto } from "./ContactPerson";
import { PillButton } from "./PillButton";

export function CEOCard() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="flex items-center gap-3">
        <PersonPhoto className="size-14" />
        <div>
          <h6 className="font-heading text-sm font-medium tracking-tight text-foreground">
            <PersonGreeting />
          </h6>
          <p className="text-sm text-neutral-500">Reach out for any equipment enquiry.</p>
        </div>
      </div>
      <PillButton href="/contact" variant="primary" className="shrink-0 px-5 py-3 text-sm sm:ml-auto sm:py-2.5">
        Ask Questions
      </PillButton>
    </div>
  );
}
