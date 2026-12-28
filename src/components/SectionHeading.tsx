type SectionHeadingProps = {
  id: string;
  kicker: string;
  heading: string;
  accent: string;
};

export function SectionHeading({ id, kicker, heading, accent }: SectionHeadingProps) {
  return (
    <div className="section-heading reveal">
      <p className="section-kicker">{kicker}</p>
      <h2 id={id}>
        {heading} <em>{accent}</em>
      </h2>
    </div>
  );
}
