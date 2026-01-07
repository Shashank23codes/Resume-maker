import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, url, image }) => {
    const siteTitle = "Resume Maker | Code Clover Studio";
    const siteDescription = "Build professional, ATS-friendly resumes in minutes with our free open-source resume builder. No sign-up required.";
    const siteUrl = "https://resumemaker.codeclover.studio"; // Placeholder URL, update when deployed
    const siteImage = "https://resumemaker.codeclover.studio/cover.png"; // Placeholder image

    const metaTitle = title ? `${title} | Code Clover Studio` : siteTitle;
    const metaDescription = description || siteDescription;
    const metaKeywords = keywords || "resume builder, free resume maker, cv builder, ats resume, code clover studio";
    const metaUrl = url ? `${siteUrl}${url}` : siteUrl;
    const metaImage = image || siteImage;

    return (
        <Helmet>
            {/* Standard Metadata */}
            <title>{metaTitle}</title>
            <meta name="description" content={metaDescription} />
            <meta name="keywords" content={metaKeywords} />
            <link rel="canonical" href={metaUrl} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={metaUrl} />
            <meta property="og:title" content={metaTitle} />
            <meta property="og:description" content={metaDescription} />
            <meta property="og:image" content={metaImage} />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={metaUrl} />
            <meta property="twitter:title" content={metaTitle} />
            <meta property="twitter:description" content={metaDescription} />
            <meta property="twitter:image" content={metaImage} />
        </Helmet>
    );
};

export default SEO;
