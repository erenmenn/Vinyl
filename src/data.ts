/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Album } from "./types";

export const ALBUMS: Album[] = [
  {
    id: "born-pink",
    title: "Born Pink",
    artist: "BLACKPINK",
    price: 42.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5ErEdBZW65_-ZscdIChbtFTg-xln8TqebdIOk1YRzX8McWVxo2YZoiU6FcHIo2-tbAw7Y3gKhEKWTQH3GnWrehF3s6hR-ykUiR2I5hnKZyDiHQiqYc38peZDe6wsqyxTnps2cG-w62cj8D8pJthcYAsdj_UDfdjbk-vsEC61CrY-MbFw6NWl_jwAnOhrm6EX1BYbH9BoT5JzthIzMjpy_5eouD_Wbi3U3rkvb0ZiIFwS4vsF2Vp61qCKaTbhNWrHL5zpLxN1QteI",
    miniImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJvoeIhPB1vPGpJ_rPLp0fef0l1r9FeYuy9xk251WVvtuddqI1DHm-RY5jl2wIW_UEQY4F1MIm7C8FKXggv1lst4wQOxjoh3eGlnxiYkdccZ8uHFw4N4uOxp56NfOR2uEZ_yxDI2MskK-6rNdncZLFM5850e2MeN_LSZaZKlSLvFbrZVJfNDKMvpJ6MXSzEUM0QkUtIy2_FMNF6CG_LGLhJYRnlftVj2QWk4UaPtAIznq4qvMs61Og2SjcLjhPBDT0TWvoPkmZ2N8",
    recordColor: "bg-[#f4a1cc]", // Translucent pink
    vinylImage: "#f4a1cc",
    description: "The highly anticipated sophomore studio album from global superstars BLACKPINK, pressed on an exclusive translucent pink vinyl. Born Pink represents a sophisticated evolution of the group's signature sound, blending classical motifs with razor-sharp electronic production.",
    secondaryDesc: "This limited edition physical release features a heavyweight 180g pressing, housed in a premium matte-finish gatefold sleeve with spot-gloss detailing. Includes a 12-page lyric booklet and an oversized poster insert.",
    releaseDate: "September 16, 2022",
    label: "YG Entertainment / Interscope",
    format: "1xLP, 180g, Gatefold, Translucent Pink Wax",
    genre: "K-POP",
    isExclusive: true,
    tracks: [
      { id: "bp-1", name: "A1. Pink Venom", duration: "3:06" },
      { id: "bp-2", name: "A2. Shut Down", duration: "2:55" },
      { id: "bp-3", name: "A3. Typa Girl", duration: "2:59" },
      { id: "bp-4", name: "A4. Yeah Yeah Yeah", duration: "2:58" },
      { id: "bp-5", name: "B1. Hard to Love", duration: "2:42" },
      { id: "bp-6", name: "B2. The Happiest Girl", duration: "3:42" },
      { id: "bp-7", name: "B3. Tally", duration: "3:04" },
      { id: "bp-8", name: "B4. Ready For Love", duration: "3:04" }
    ]
  },
  {
    id: "midnights",
    title: "Midnights",
    artist: "Taylor Swift",
    price: 45.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA30MV8dgciVMYmgYOzQ0Qv2ryG8CuB6-YbdR4aKPy4ki_cCRg7WjK8WNv0KhzHMAnX1Ien7xcJV_Eds12m7FxZoAhSEO-4N6dPlEVUvisAI46lsmc34hYm_wVM7JUiauMdJI-sTfD4OWxvFaufwWcd0Am5r7qnaJuG08Y7tpkQhpgp3Um2qeEOldcGId2cgXaB5bEkgZfONLOMQ-QDfyj2vV7SUYFBFDZLDPd017x9mqa2Ddbf-JBW6O1x4F_bsy0A4q2Pp2V5ZS0",
    recordColor: "bg-[#1d3e5e]", // Dark translucent blue
    vinylImage: "#1d3e5e",
    description: "Midnights is the tenth studio album by American singer-songwriter Taylor Swift, released in 2022. It is a concept album about nocturnal contemplations, written and produced primarily with longtime collaborator Jack Antonoff.",
    secondaryDesc: "Pressed on premium Love-Potion Blue marbled heavy vinyl, this gatefold edition captures the twilight state of self-analysis with sleek pop soundscapes. Includes unique stargazing inner sleeves.",
    releaseDate: "October 21, 2022",
    label: "Republic Records",
    format: "1xLP, Blue Marbled Gatefold Pressing",
    genre: "POP",
    tracks: [
      { id: "ts-1", name: "A1. Lavender Haze", duration: "3:22" },
      { id: "ts-2", name: "A2. Maroon", duration: "3:38" },
      { id: "ts-3", name: "A3. Anti-Hero", duration: "3:20" },
      { id: "ts-4", name: "A4. Snow on the Beach", duration: "4:16" },
      { id: "ts-5", name: "B1. You're on Your Own, Kid", duration: "3:14" },
      { id: "ts-6", name: "B2. Midnight Rain", duration: "2:54" },
      { id: "ts-7", name: "B3. Question...?", duration: "3:30" },
      { id: "ts-8", name: "B4. Vigilante Shit", duration: "2:44" }
    ]
  },
  {
    id: "am",
    title: "AM",
    artist: "Arctic Monkeys",
    price: 35.00,
    image: "https://lh3.googleusercontent.com/aida/AP1WRLtsGiTn6436NjzlXuJscgKm7dyylh7cZGVJFqLzNBw13SsAjcHfMunoHeGb45OoHmoYYTmnFGloPjQnXN2i_jV4_kePsMaKHMK60cn-sBmGQGksK6bbmx4MVyE8a_oXZQ_VTuJhXhZQl6TWB2grCvHznry8WuaO1Gn4OSJl4uh98T38dXkEcx7JO4CzBWIudHijmIYOY7qkRDiX1pAZqjIpvI6oysAWZwmj4M35bUu0B9dKOPuu8oiIVtg",
    miniImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_h9fMRftUc-Ayawf89hcumXoxUXeS7h8um2Nvc3pHmEiwqHNdkUnQVpOVCYtRcFvvOE9jaLadSFm8BzVzNCuK2-G9X8Hv9XUEWbEuWOhXQvW_rD-FnkBd7QbnjQk0B1G5aiP74e2m5tLpwMpDavOyz2hBp0WMkpG6K4MO24MeEomxUVBc7W6xcKlVozQmI6JGr2xEfeFbLLZP4YFFn2iQsZFMqXiyN8zOkLcyi0SAxJSIr8tYEpyupqlitkyujNdefgYMfJNFg4c",
    recordColor: "bg-[#111111]", // Pure black vinyl
    vinylImage: "#111111",
    description: "AM is the fifth studio album by British indie rock band Arctic Monkeys. It features guest appearances from Josh Homme, Bill Ryder-Jones and Pete Thomas, and is heavily influenced by G-Funk and hip hop beats.",
    secondaryDesc: "Housed in the iconic minimalist soundwave sleeve, this release is certified triple platinum. Classic heavyweight black 180g vinyl with pristine analog mastering for incredible low end sound.",
    releaseDate: "September 9, 2013",
    label: "Domino Recording Co.",
    format: "1xLP, 180g Heavy Vinyl, Matte Finish Sleeve",
    genre: "INDIE",
    tracks: [
      { id: "am-1", name: "A1. Do I Wanna Know?", duration: "4:32" },
      { id: "am-2", name: "A2. R U Mine?", duration: "3:20" },
      { id: "am-3", name: "A3. One for the Road", duration: "3:26" },
      { id: "am-4", name: "A4. Arabella", duration: "3:27" },
      { id: "am-5", name: "B1. I Want It All", duration: "3:01" },
      { id: "am-6", name: "B2. No. 1 Party Anthem", duration: "4:03" },
      { id: "am-7", name: "B3. Mad Sounds", duration: "3:35" },
      { id: "am-8", name: "B4. Fireside", duration: "3:01" }
    ]
  },
  {
    id: "random-access-memories",
    title: "Random Access Memories",
    artist: "Daft Punk",
    price: 48.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlzB8rYstuVblQUg0cfaC9LvEdtZUIx9IA674IqmJFrv0Tig6tNSR8Y75FxUu4cFsON9U2TRVBb74J3vjFOaP38r8s-h6D2uoPo3byyWJaMAs4xg6JGBSVNt9gZUCu8n6gi1EtGRKIOkVBVR-0ByPG0Zl5lOtwWTspOpyGm1-aGfdZhhPNnwGpiEmaNWQEBFTLJgLCAhgm11abUSF0yPonW_bvbmAmWeW7bVwXNIWDBTU1Ad6VYAxKDrYKmGK39k9N5M-EA1TbugY",
    recordColor: "bg-[#0b0b0b]", // Black double LP
    vinylImage: "#0b0b0b",
    description: "Random Access Memories is the fourth and final studio album by French electronic music duo Daft Punk. It pays tribute to late 1970s and early 1980s American music, particularly from Los Angeles and New York.",
    secondaryDesc: "Audiophile double-LP pressing on 180-gram vinyl in a exquisite gold-foiled gatefold jacket with a rich 8-page booklet. Features 'Get Lucky' and 'Instant Crush' with unparalleled high dynamic range.",
    releaseDate: "May 17, 2013",
    label: "Columbia Records / Daft Life",
    format: "2xLP, 180g Audiophile Pressing, Gatefold",
    genre: "ELECTRONIC",
    tracks: [
      { id: "dp-1", name: "A1. Give Life Back to Music", duration: "4:35" },
      { id: "dp-2", name: "A2. The Game of Love", duration: "5:22" },
      { id: "dp-3", name: "A3. Giorgio by Moroder", duration: "9:04" },
      { id: "dp-4", name: "B1. Within", duration: "3:48" },
      { id: "dp-5", name: "B2. Instant Crush", duration: "5:37" },
      { id: "dp-6", name: "B3. Lose Yourself to Dance", duration: "5:53" },
      { id: "dp-7", name: "C1. Touch", duration: "8:18" },
      { id: "dp-8", name: "C2. Get Lucky", duration: "6:09" }
    ]
  },
  {
    id: "harrys-house",
    title: "Harry's House",
    artist: "Harry Styles",
    price: 38.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB50OVMDsaAMj2nQUR5aIvkYzHTEEHJT6itgIRiC1eFA-S-jHARVfBGI9Tz9_G3vs4dWNsM7QpFvTDrIyVxnhOxw8ICgL7xWRbAtJiKb6LVTXa6A1lRnteWDkbAdCo-wOaJYPA0CaEX58giEWgDmaashGraWi8wF6fmGzIp6B9tfzrv9GQR2aBKjcHFChJNUT4OEjaH8ZwhwDzKKjCAr-PS1FNFEopUxVK56IwquTXsSjJHLsrYuNUUI0yqnnrNYXXpoXJrJm_7t3c",
    recordColor: "bg-[#e89d81]", // Soft peach translucent vinyl
    vinylImage: "#e89d81",
    description: "Harry's House is the third studio album by English singer-songwriter Harry Styles, released in 2022. It is Styles' most introspective and sonic-diverse offering, combining synth-pop, city pop and acoustic folk.",
    secondaryDesc: "This exclusive Sea Glass and Peach marbled vinyl makes Harry's House a decorative centerpiece. Housed in a heavyweight direct-to-board high-grain gatefold sleve.",
    releaseDate: "May 20, 2022",
    label: "Columbia Records / Erskine",
    format: "1xLP, Peach Marbled Sea Glass, Gatefold",
    genre: "POP",
    tracks: [
      { id: "hs-1", name: "A1. Music for a Sushi Restaurant", duration: "3:14" },
      { id: "hs-2", name: "A2. Late Night Talking", duration: "2:58" },
      { id: "hs-3", name: "A3. Grapejuice", duration: "3:12" },
      { id: "hs-4", name: "A4. As It Was", duration: "2:47" },
      { id: "hs-5", name: "B1. Daylight", duration: "2:45" },
      { id: "hs-6", name: "B2. Little Freak", duration: "3:23" },
      { id: "hs-7", name: "B3. Matilda", duration: "4:05" },
      { id: "hs-8", name: "B4. Cinema", duration: "4:03" }
    ]
  },
  {
    id: "tunnel-under-ocean-blvd",
    title: "Tunnel Under Ocean Blvd",
    artist: "Lana Del Rey",
    price: 40.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoYipm-ExB_IEnBoLMGJbAtIZ_Lm5w5jEda5P4rl_w6kDZGpiB5_avVNZkf-OZcf5gP0nWUDu_KlmBlahTYaLfsQx-RbPruVhY-klk_tkrIdcZyeKVd7IKIMmyf3c1A5Y5fSWjjObUTZiP8aAuEWpaPuQ5Rl4OESEUAE3XuR-3KZuV612uN7pQ6cFeCLDnVu2hRcoGfNyGRjTfH568ShWe1MAGKSDop4Y9BezhnJr_kXoc-pDcgpWVibGy3DV5y5znSdyBPh1sydw",
    recordColor: "bg-[#eccda6]", // Cream/beige vinyl
    vinylImage: "#eccda6",
    description: "Did you know that there's a tunnel under Ocean Blvd is the ninth studio album by American singer-songwriter Lana Del Rey. It contains elements of Americana, orchestral pop, folk, and alternative hip hop.",
    secondaryDesc: "Exclusive collector's edition pressed on heavy Cream opaque vinyl. Spotlights Del Rey's intimate, novelistic storytelling with luxurious, airy spatial room dynamics.",
    releaseDate: "March 24, 2023",
    label: "Interscope / Polydor Records",
    format: "2xLP, 140g Cream Opaque, Gatefold Jacket",
    genre: "INDIE",
    tracks: [
      { id: "ld-1", name: "A1. The Grants", duration: "4:55" },
      { id: "ld-2", name: "A2. Did you know that there's a tunnel...", duration: "4:45" },
      { id: "ld-3", name: "A3. Sweet", duration: "3:35" },
      { id: "ld-4", name: "B1. A&W", duration: "7:13" },
      { id: "ld-5", name: "B2. Judah Smith Interlude", duration: "4:36" },
      { id: "ld-6", name: "B3. Candy Necklace", duration: "5:14" },
      { id: "ld-7", name: "C1. Kintsugi", duration: "6:18" },
      { id: "ld-8", name: "C2. Fingertips", duration: "5:48" }
    ]
  },
  {
    id: "sos",
    title: "SOS",
    artist: "SZA",
    price: 36.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJIN_-s4grYy6Ul2p2_iYWmhTgh1wptN3E_FP6erwnEdPX6oAQRNZSi_KhPory3XrgBBXVDlqHvETgU5EVNxml2bVRVw-ka5Ddh1It6lK994EqZtK8Le5KTFn2CeBp_QKaqPJccLfg_Qo2aqiKxms9mAygM_QpaKZ3GayiM0Hx2QNjoqlpNh_FELvI87lbfai0IDnCDTxoXHCAE12pFydjaPNu-z3N73XQonZjAFH5LxIkHX-YZp9Pxg1X8JV5HiFIEuf4D3phZpg",
    recordColor: "bg-[#1f4a5c]", // Dark maritime blue vinyl
    vinylImage: "#1f4a5c",
    description: "SOS is the second studio album by American R&B singer SZA. An expansive 23-track epic, it blends alternative R&B, pop-punk, indie rock, and rap, and showcases a searing lyrical intensity.",
    secondaryDesc: "This heavyweight dual vinyl pressing comes in a marine-dark aesthetic representing solace and survival. Exceptional bottom end control and wide surround imaging.",
    releaseDate: "December 9, 2022",
    label: "TDE / RCA Records",
    format: "2xLP, Maritime Blue Opaque Vinyl",
    genre: "R&B",
    tracks: [
      { id: "sz-1", name: "A1. SOS", duration: "1:57" },
      { id: "sz-2", name: "A2. Kill Bill", duration: "2:33" },
      { id: "sz-3", name: "A3. Seek & Destroy", duration: "3:23" },
      { id: "sz-4", name: "A4. Low", duration: "3:01" },
      { id: "sz-5", name: "B1. Blind", duration: "2:30" },
      { id: "sz-6", name: "B2. Shirt", duration: "3:01" },
      { id: "sz-7", name: "B3. I Hate U", duration: "2:54" },
      { id: "sz-8", name: "B4. Snooze", duration: "3:21" }
    ]
  },
  {
    id: "guts",
    title: "GUTS",
    artist: "Olivia Rodrigo",
    price: 34.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpKTlcl94dimzr1evGBQIgQG7vaI7mHnoir4DZICkJ-0gx5tHnonBZ_gGy1-FGLCdhccyda2tuNhNH0GcueySi8UjsxSQf0TuPrDz0J5WuFbvqivv3Wl-m0LypJ9fXGFwJLKUGUfhin-CN_nOWtFT9TXXNyY0Y3XUHrbWSpyZfDKCt7J4j9irAvBvG1iMOERH99UZqMWvH9DgJT9ZjKm0IejP4HaK35ivV71DzLVL7d2i9erH2nSKVDPog_mbAh72U8YrKe-HtHSg",
    recordColor: "bg-[#7a3ea5]", // Deep royal purple
    vinylImage: "#7a3ea5",
    description: "GUTS is the second studio album by singer-songwriter Olivia Rodrigo. Described as 'dynamic and genre-fluid', it is driven by indie sleaze guitars and energetic pop-punk hooks.",
    secondaryDesc: "A masterclass in rock-revival sound engineering. Pressed on high-translucency Violet Lavender vinyl with high-contrast lyrics fold-out and premium tactile inner-jacket.",
    releaseDate: "September 8, 2023",
    label: "Geffen Records",
    format: "1xLP, Translucent Lavender Wax, Heavyweight",
    genre: "POP",
    tracks: [
      { id: "or-1", name: "A1. all-american bitch", duration: "2:45" },
      { id: "or-2", name: "A2. bad idea right?", duration: "3:04" },
      { id: "or-3", name: "A3. vampire", duration: "3:39" },
      { id: "or-4", name: "A4. lacy", duration: "2:57" },
      { id: "or-5", name: "B1. ballad of a homeschooled girl", duration: "3:23" },
      { id: "or-6", name: "B2. making the bed", duration: "3:18" },
      { id: "or-7", name: "B3. logical", duration: "3:51" },
      { id: "or-8", name: "B4. get him back!", duration: "3:31" }
    ]
  },
  {
    id: "after-hours",
    title: "After Hours",
    artist: "The Weeknd",
    price: 44.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAqOSEhP4KZb5kOzuYcFqpwdT-Z7-TtTRRzB8Bra2V_wJzwAS0-sLwsXg70hZ5XrxNSzc4ci9JpaZofx9pDJwxyChui08EvWRS5VGXKeuzb-xMQ6DpqYB3y_D3PLkrzGxBD0UAi7JJUPb0joxlq0FFGvZrazj1R8RVrczDq1zsd8rEdZZtwNNYZyrujonnWIio-ahc7r468OiEHTdqiEUpcrkpXP4E9TQWdok6yXugcy_jdGVDI5zzq2X0ntZSp8FbXKyCP0yzpBag",
    recordColor: "bg-[#bd1114]", // Translucent blood red
    vinylImage: "#bd1114",
    description: "After Hours is the fourth studio album by Canadian singer the Weeknd. It heavily parameters synth-wave, dream pop, electro, and contemporary rhythm and blues, dealing with loneliness and redemption.",
    secondaryDesc: "Audiophile collector's pressing of synthetic gold and blood-red swirl. Beautifully preserves the ultra-saturated cinematic beats and 80s throwback retro production.",
    releaseDate: "March 20, 2020",
    label: "XO / Republic Records",
    format: "2xLP, Blood Red & Gold Swirl Colorway",
    genre: "R&B",
    tracks: [
      { id: "tw-1", name: "A1. Alone Again", duration: "4:10" },
      { id: "tw-2", name: "A2. Too Late", duration: "3:59" },
      { id: "tw-3", name: "A3. Hardest to Love", duration: "3:31" },
      { id: "tw-4", name: "B1. Scared to Live", duration: "3:11" },
      { id: "tw-5", name: "B2. Snowchild", duration: "4:07" },
      { id: "tw-6", name: "B3. Escape from LA", duration: "5:55" },
      { id: "tw-7", name: "C1. Heartless", duration: "3:18" },
      { id: "tw-8", name: "C2. Faith", duration: "4:43" },
      { id: "tw-9", name: "C3. Blinding Lights", duration: "3:21" }
    ]
  },
  {
    id: "folklore",
    title: "Folklore",
    artist: "Taylor Swift",
    price: 45.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJvoeIhPB1vPGpJ_rPLp0fef0l1r9FeYuy9xk251WVvtuddqI1DHm-RY5jl2wIW_UEQY4F1MIm7C8FKXggv1lst4wQOxjoh3eGlnxiYkdccZ8uHFw4N4uOxp56NfOR2uEZ_yxDI2MskK-6rNdncZLFM5850e2MeN_LSZaZKlSLvFbrZVJfNDKMvpJ6MXSzEUM0QkUtIy2_FMNF6CG_LGLhJYRnlftVj2QWk4UaPtAIznq4qvMs61Og2SjcLjhPBDT0TWvoPkmZ2N8", // Fallback to elegant gray
    recordColor: "bg-[#717171]", // In the Trees Gray marbled
    vinylImage: "#717171",
    description: "Folklore is the eighth studio album by Taylor Swift. Made in quarantine as an unexpected release, it is an indie-folk masterpiece created in collaboration with Aaron Dessner and Jack Antonoff.",
    secondaryDesc: "The special edition 'In the Trees' variant pressed on exquisite custom marbled light charcoal wax. Captures every subtle classical instrumentation, piano cord, and whispered acoustic poetry on vinyl.",
    releaseDate: "July 24, 2020",
    label: "Republic Records",
    format: "2xLP, 'In the Trees' Collector's Gray Marbled Pressing",
    genre: "INDIE",
    tracks: [
      { id: "f-1", name: "A1. the 1", duration: "3:30" },
      { id: "f-2", name: "A2. cardigan", duration: "3:59" },
      { id: "f-3", name: "A3. the last great american dynasty", duration: "3:51" },
      { id: "f-4", name: "B1. exile (feat. Bon Iver)", duration: "4:45" },
      { id: "f-5", name: "B2. my tears ricochet", duration: "4:15" },
      { id: "f-6", name: "B3. mirrorball", duration: "3:29" },
      { id: "f-7", name: "C1. seven", duration: "3:28" },
      { id: "f-8", name: "C2. august", duration: "4:21" }
    ]
  }
];
