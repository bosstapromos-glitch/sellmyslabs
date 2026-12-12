export function publicMetadata(path, title, description) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | SellMySlabs`,
      description,
      url: path,
      type: "website",
      siteName: "SellMySlabs",
      images: [{ url: "/opengraph-image?v=2", width: 1200, height: 630, alt: "SellMySlabs" }],
    },
  };
}

export const guides = {
  graded: {
    path: "/sell-graded-cards", label: "Graded cards",
    title: "Sell Graded Cards | PSA, CGC, BGS & TAG",
    description: "Find your slab’s certification number, take clear photos and compare a direct offer with consignment for PSA, CGC, BGS and TAG cards.",
    heading: "Sell graded cards",
    intro: "We buy and consign PSA, CGC, BGS and TAG slabs. Start with the label at the top of each holder.",
    photo: "lugia", alt: "Graded Aquapolis Lugia card with the PSA label above the artwork",
    sections: [
      ["Read the label", "Enter the grading company, grade and certification number for each slab. Use the number that identifies this particular holder. The card’s set number, such as 4/102, identifies the design and won’t work as a certificate."],
      ["Photograph the holder", "Set the slab on a plain surface in indirect light. Keep all four edges in frame, then zoom in on the photo to check that the label is sharp. Include the back and a close-up of any chips or cracks."],
      ["Submitting a larger collection", "Use Import CSV on the request form to add your list. Keep the photos in the same order as the list so each certificate is easy to match."],
      ["Before shipping", "Confirm the offer and delivery details first. You cover shipping and insurance. For direct purchases containing slabs, allow 1–2 weeks after delivery for inspection. We initiate payment the day the items pass inspection."],
    ],
  },
  pokemon: {
    path: "/sell-pokemon-cards", label: "Pokémon cards",
    title: "Sell Pokémon Cards, Binders & Sealed Products",
    description: "Prepare raw Pokémon cards, graded singles and sealed packs or boxes for a direct offer or consignment. Learn which set, language and condition details to include.",
    heading: "Sell Pokémon cards",
    intro: "Have a binder, a few graded cards or a sealed box? Show us what makes your copy different.",
    photo: "charizard", alt: "First-edition German Charizard in a PSA holder",
    sections: [
      ["Identify the printing", "Start with the name and collector number near the bottom of the card. Include the set, language and any edition stamp. For a foil card, tell us whether the artwork, the background or both catch the light."],
      ["Show the condition", "For raw cards, include a straight-on photo of the front and back. The dark border on the back helps show edge wear. Add an angled photo if the surface has a crease or scratch."],
      ["Binders and sealed products", "Photograph binder pages in order and add close-ups of the cards you want us to see first. Leave sealed products unopened. Show the box name, seals, corners and any tears in the wrap."],
      ["Choose a price", "For a direct sale you can suggest one price for the collection. For consignment, suggest a price for each item and review buyer offers in your account."],
    ],
  },
  sports: {
    path: "/sell-sports-cards", label: "Sports cards",
    title: "Sell Sports Cards | Baseball, Basketball & More",
    description: "Sell or consign baseball, basketball, football, soccer and hockey cards. Learn how to identify parallels, numbered cards, autographs and graded rookies.",
    heading: "Sell sports cards",
    intro: "We review baseball, basketball, football, soccer and hockey cards, from raw singles to graded rookies.",
    photo: "wembanyama", alt: "Victor Wembanyama Prizm basketball card in a PSA holder",
    sections: [
      ["Start with the year and set", "Include the player, season, brand, set and card number. A photo of the back often gives us the information we need to distinguish similar releases."],
      ["Show the variation", "Include a photo at a slight angle for foil or patterned parallels. If there’s a serial stamp such as 07/25, show the full stamp. For graded cards, enter the separate certification number from the holder."],
      ["Autographs and memorabilia cards", "Photograph the signature or patch and any authentication statement on the reverse. Note damage around the patch window, surface marks or fading that a straight-on photo might miss."],
      ["Selling a team or player collection", "A direct offer covers the collection as a whole. If you’d rather consider individual buyer offers, ask about selling singles or lots on consignment."],
    ],
  },
  local: {
    path: "/sell-cards-twin-falls", label: "Twin Falls shop",
    title: "Sell Pokémon & Sports Cards in Twin Falls, ID",
    description: "Visit Lifestyle Cards & Collectibles on Filer Avenue East in Twin Falls, Idaho. Get directions, call the shop or send photos of your cards before visiting.",
    heading: "Sell cards in Twin Falls",
    intro: "Bring your Pokémon cards, sports cards or sealed products to the shop, or send photos before you visit.",
    photo: "yamal", alt: "Lamine Yamal soccer card graded by PSA",
    sections: [
      ["Before you visit", "Call to confirm today’s availability, especially for a large collection. If you already have a request, bring your reference number so we can find it."],
      ["What to bring", "Keep graded cards in their holders and leave sealed boxes unopened. Bring raw cards in sleeves or binders. A list of your items and any asking prices helps us work through a larger collection."],
      ["Selling at the shop", "Ask about a direct purchase for one total price or consignment in store and on eBay. With consignment, you review the arrangement and buyer offers in your account. We pay you as soon as the buyer pays us."],
    ],
  },
};
