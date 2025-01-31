import Head from "next/head";

interface SEOProps {
    title: string
    sitename?: string
    description: string
}

const SEO = ({ description, title, sitename }: SEOProps) => {
    return (
        <div className="hidden">
            {sitename && <title>{`${title} | ${sitename}`}</title>}
            {!sitename && <title>{`${title}`}</title>}
            <meta name="description" content={description} />
        </div>
    );
};

export { SEO };