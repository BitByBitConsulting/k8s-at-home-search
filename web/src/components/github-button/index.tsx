import { useEffect, useRef, type AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { [key: `data-${string}`]: string };

// a plain link that github-buttons turns into a button in the browser
export default function GitHubButton(props: Props) {
    const container = useRef<HTMLSpanElement>(null);
    const link = useRef<HTMLAnchorElement>(null);

    useEffect(() => {
        let button: HTMLElement | undefined;
        let cancelled = false;
        // needs the document when it loads, so it can't be imported on the server
        import("github-buttons").then(({ render }) => {
            if (cancelled || !link.current) return;
            render(link.current, (el) => {
                if (cancelled) return;
                button = el;
                container.current?.append(el);
                if (link.current) link.current.hidden = true;
            });
        });
        return () => {
            cancelled = true;
            button?.remove();
        };
    }, []);

    return <span ref={container}><a {...props} ref={link} /></span>;
}
