import { content, resumeHref } from "../content";

type ResumeLinkProps = {
  className: string;
};

export function ResumeLink({ className }: ResumeLinkProps) {
  return (
    <a className={className} href={resumeHref} download={content.resume.filename} aria-label={content.resume.downloadLabel}>
      {content.resume.downloadLabel}
    </a>
  );
}
