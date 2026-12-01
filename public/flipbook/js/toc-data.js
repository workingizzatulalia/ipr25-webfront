// Table of contents, taken from the report's own Contents page (PDF page 7).
//
// `page` is the page number PRINTED in the report (footer).
// `pdf` is used instead where an entry has no printed number
// (chapter openers, covers): it is the page number in the PDF file.
// Printed page n sits on PDF page n + 6 (see printedToPdf).
window.FLIPBOOK_TOC = {
  printedToPdf: 6,
  entries: [
    { title: "Front cover", pdf: 1 },
    { title: "Chairman’s Statement", page: 2 },
    { title: "Executive Summary", page: 4 },
    {
      title: "1. Licensing", pdf: 15, items: [
        { title: "Key Highlights 2025", page: 11 },
        { title: "Overview of Licensing Framework", page: 12 },
        { title: "Licensing Structure and Categories", page: 12 },
        { title: "Licensing Profile over the Years", page: 13 },
        { title: "Licensing Activity and Developments", page: 15 },
        { title: "Ownership and Market Structure: Shareholding Composition of Individual Licensees", page: 20 },
        { title: "Overall Licensing Landscape", page: 21 },
      ],
    },
    {
      title: "2. Economic Performance of the Industry", pdf: 29, items: [
        { title: "Key Highlights 2025", page: 25 },
        { title: "C&M Industry Market Performance", page: 26 },
        { title: "C&M Industry Market Capitalisation", page: 26 },
        { title: "C&M Industry Financial Performance", page: 30 },
        { title: "Telecommunications Sector", page: 31 },
        { title: "Broadcasting Sector", page: 36 },
        { title: "Postal and Courier Sector", page: 36 },
        { title: "ACE Market Overview and Performance", page: 37 },
      ],
    },
    {
      title: "3. Services and Connectivity", pdf: 47, items: [
        { title: "Key Highlights 2025", page: 43 },
        { title: "Broadband and Economic Growth", page: 44 },
        { title: "Broadband in Malaysia", page: 45 },
        { title: "Fixed Broadband", page: 46 },
        { title: "Mobile Broadband", page: 47 },
        { title: "Satellite Broadband", page: 48 },
        { title: "The Development and Achievement of Pelan Jalinan Digital Negara (JENDELA)", page: 50 },
        { title: "Mobile Cellular Services", page: 56 },
        { title: "Mobile Virtual Network Operator", page: 60 },
        { title: "5G Development in Malaysia", page: 62 },
      ],
    },
    {
      title: "4. Content Services", pdf: 73, items: [
        { title: "Key Highlights 2025", page: 69 },
        { title: "Broadcasting and Content Landscape in Malaysia", page: 70 },
        { title: "Television Broadcasting Industry", page: 73 },
        { title: "Radio Broadcasting Industry", page: 81 },
        { title: "Advertising Trends and Media Monetisation", page: 86 },
      ],
    },
    {
      title: "5. Online and Community Services", pdf: 95, items: [
        { title: "Key Highlights 2025", page: 91 },
        { title: "Malaysia’s Online Ecosystem", page: 92 },
        { title: "NADI as a Community Empowerment Platform", page: 92 },
        { title: "Advancing Cashless Adoption", page: 101 },
        { title: "Growth of Malaysia’s E-Commerce Ecosystem", page: 102 },
        { title: "Online Safety and Awareness", page: 107 },
        { title: "Public Key Infrastructure", page: 112 },
      ],
    },
    {
      title: "6. Postal and Courier", pdf: 121, items: [
        { title: "Key Highlights 2025", page: 117 },
        { title: "Postal and Courier Industry Overview", page: 118 },
        { title: "Postal Services", page: 119 },
        { title: "Courier Services", page: 127 },
        { title: "Courier Industry Transformation and Market Landscape", page: 127 },
        { title: "Courier Traffic and Operational Expansion", page: 130 },
        { title: "Courier Industry Innovation and Sustainability", page: 138 },
        { title: "Pelan Accelerator Kurier Negara (PAKEJ)", page: 142 },
        { title: "PAKEJ Pillar 1: Business Innovation", page: 145 },
        { title: "PAKEJ Pillar 2: Policy and Regulatory", page: 149 },
      ],
    },
    {
      title: "7. Quality of Services", pdf: 159, items: [
        { title: "Key Highlights 2025", page: 155 },
        { title: "Part A: Consumer Protection and Compliance Related Activities", page: 156 },
        { title: "Consumer Protection and Complaint Management", page: 156 },
        { title: "Consumer Protection Regulatory Initiatives", page: 161 },
        { title: "Strategic Consumer-Oriented Initiatives", page: 172 },
        { title: "Part B: Communication Regulations and Industry Voluntary Forums", page: 173 },
        { title: "Market Regulation", page: 173 },
        { title: "Content Regulation", page: 176 },
        { title: "Compliance of CASP (I) Licence Conditions", page: 178 },
        { title: "Communications and Multimedia Consumer Forum of Malaysia", page: 179 },
        { title: "Communications and Multimedia Content Forum of Malaysia", page: 181 },
        { title: "Postal Forum", page: 183 },
        { title: "Malaysian Technical Standards Forum Bhd", page: 185 },
        { title: "MCMC NEXUS: Network Performance and User Experience Monitoring Application", page: 188 },
      ],
    },
    {
      title: "8. Outlook", pdf: 197, items: [
        { title: "Telecommunications Outlook", page: 194 },
        { title: "Cloud, Data Centres and AI-Enabled Services: Implications for the C&M Industry", page: 200 },
        { title: "Broadcasting and Content Outlook", page: 201 },
        { title: "Postal and Courier Outlook", page: 204 },
      ],
    },
    {
      title: "Other Information", pdf: 212, items: [
        { title: "Appendices", page: 207 },
        { title: "List of Abbreviations", page: 228 },
        { title: "Contact Us", page: 230 },
      ],
    },
    { title: "Back cover", back: true },
  ],
};
