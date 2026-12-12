import { EmailAddress, IconAgentBadge, NameWithCredentials, PhoneWithText, Portrait } from "@/components/ui";

export function AgentCard() {
  return (
    <div className="mx-auto w-full max-w-md text-center">
      <Portrait priority />
      <p className="mt-5 text-center font-display text-3xl leading-tight text-navy sm:text-4xl">
        <NameWithCredentials />
      </p>
      <p className="mt-1 text-center text-base text-slate">Broker Associate, eXp Realty</p>
      <div className="mt-3 flex justify-center text-xl sm:text-2xl">
        <PhoneWithText />
      </div>
      <div className="mt-1 flex justify-center">
        <EmailAddress />
      </div>
      <div className="mt-4 flex justify-center">
        <IconAgentBadge size={140} />
      </div>
    </div>
  );
}
