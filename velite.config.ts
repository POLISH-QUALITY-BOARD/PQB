import type { Element, Root } from 'hast';
import rehypeExternalLinks from 'rehype-external-links';
import { visit } from 'unist-util-visit';
import { defineCollection, defineConfig, s } from 'velite';

const base = process.env.BASE_PATH ?? '';

const href = () =>
  s
    .string()
    .transform((h) =>
      /^https?:|^mailto:|^#/.test(h) ? h : base + (h.startsWith('/') ? h : '/' + h)
    );

const rehypeBasePath = () => (tree: Root) => {
  visit(tree, 'element', (node: Element) => {
    if (
      node.tagName === 'a' &&
      typeof node.properties?.href === 'string' &&
      node.properties.href.startsWith('/')
    ) {
      node.properties.href = base + node.properties.href;
    }
  });
};

const announcement = defineCollection({
  name: 'Announcement',
  pattern: 'announcement.md',
  single: true,
  schema: s.object({
    istqb: s.markdown(),
    ireb: s.markdown()
  })
});

const navbar = defineCollection({
  name: 'Navbar',
  pattern: 'navbar.md',
  single: true,
  schema: s.object({
    brand: s.object({
      ariaLabel: s.string(),
      alt: s.string()
    }),
    navigation: s.object({
      ariaLabel: s.string()
    }),
    hamburgerButton: s.object({
      openLabel: s.string(),
      closeLabel: s.string()
    }),
    navbarItems: s.array(
      s.union([
        s.object({
          href: href().optional(),
          text: s.string(),
          children: s.array(
            s.object({
              href: href(),
              text: s.string()
            })
          )
        }),
        s.object({
          href: href(),
          text: s.string()
        })
      ])
    ),
    joinUsButton: s.object({
      href: href(),
      text: s.string()
    })
  })
});

const hero = defineCollection({
  name: 'Hero',
  pattern: 'hero.md',
  single: true,
  schema: s.object({
    logo: s.object({
      alt: s.string()
    }),
    learnMoreLink: s.object({
      href: href(),
      text: s.string()
    }),
    body: s.markdown()
  })
});

const featuredContent = defineCollection({
  name: 'FeaturedContent',
  pattern: 'sections/featured-content.md',
  single: true,
  schema: s.object({
    heading: s.string(),
    openButton: s.object({
      text: s.string()
    }),
    whitepapers: s.object({
      label: s.string(),
      links: s.array(
        s.object({
          href: href(),
          title: s.string()
        })
      )
    }),
    body: s.markdown()
  })
});

const join = defineCollection({
  name: 'Join',
  pattern: 'sections/join.md',
  single: true,
  schema: s.object({
    heading: s.string(),
    benefits: s.object({
      trainings: s.object({
        heading: s.string(),
        description: s.string()
      }),
      community: s.object({
        heading: s.string(),
        description: s.string()
      }),
      trends: s.object({
        heading: s.string(),
        description: s.string()
      }),
      support: s.object({
        heading: s.string(),
        description: s.string()
      })
    }),
    steps: s.object({
      heading: s.string(),
      downloadMembershipDeclaration: s.object({
        heading: s.string(),
        description: s.string(),
        action: s.object({
          href: href(),
          text: s.string()
        })
      }),
      downloadNdaDeclaration: s.object({
        heading: s.string(),
        description: s.string(),
        action: s.object({
          href: href(),
          text: s.string()
        })
      }),
      sendDocuments: s.object({
        heading: s.string(),
        description: s.string(),
        action: s.object({
          address: s.string()
        })
      })
    }),
    body: s.markdown()
  })
});

const portfolioSchema = s.object({
  heading: s.string(),
  anchor: s.object({
    href: href(),
    title: s.string(),
    image: s.object({
      asset: s.enum(['istqb', 'ireb']),
      alt: s.string()
    })
  }),
  body: s.markdown()
});

const istqbPortfolio = defineCollection({
  name: 'IstqbPortfolio',
  pattern: 'sections/portfolio.md',
  single: true,
  schema: portfolioSchema
});

const irebPortfolio = defineCollection({
  name: 'IrebPortfolio',
  pattern: 'sections/ireb-portfolio.md',
  single: true,
  schema: portfolioSchema
});

const dictionarySchema = s.object({
  heading: s.string(),
  description: s.string(),
  link: s.object({
    href: href(),
    text: s.string()
  }),
  body: s.markdown()
});

const istqbDictionary = defineCollection({
  name: 'IstqbDictionary',
  pattern: 'sections/portfolio/dictionary.md',
  single: true,
  schema: dictionarySchema
});

const irebDictionary = defineCollection({
  name: 'IrebDictionary',
  pattern: 'sections/ireb-portfolio/dictionary.md',
  single: true,
  schema: dictionarySchema
});

const scrSchema = s.object({
  heading: s.string(),
  description: s.string(),
  registryLink: s.object({
    href: href(),
    text: s.string()
  }),
  addToRegistryLink: s
    .object({
      href: href(),
      text: s.string()
    })
    .optional(),
  body: s.markdown()
});

const istqbScr = defineCollection({
  name: 'IstqbScr',
  pattern: 'sections/portfolio/scr.md',
  single: true,
  schema: scrSchema
});

const irebScr = defineCollection({
  name: 'IrebScr',
  pattern: 'sections/ireb-portfolio/scr.md',
  single: true,
  schema: scrSchema
});

const scrPage = defineCollection({
  name: 'ScrPage',
  pattern: 'pages/scr.md',
  single: true,
  schema: s.object({
    heading: s.string(),
    steps: s.object({
      heading: s.string(),
      items: s.array(
        s.object({
          title: s.string(),
          description: s.markdown(),
          action: s
            .object({
              type: s.enum(['downloads', 'email']),
              downloads: s
                .array(
                  s.object({
                    label: s.string(),
                    href: href()
                  })
                )
                .optional(),
              address: s.string().optional()
            })
            .optional()
        })
      )
    }),
    body: s.markdown()
  })
});

const wbtPageSchema = s.object({
  heading: s.string(),
  videoId: s.string(),
  videoTitle: s.string(),
  body: s.markdown()
});

const wbtPoland2026Page = defineCollection({
  name: 'WbtPoland2026Page',
  pattern: 'pages/wbt-poland-2026.md',
  single: true,
  schema: wbtPageSchema
});

const wbtFinal2026Page = defineCollection({
  name: 'WbtFinal2026Page',
  pattern: 'pages/wbt-final-2026.md',
  single: true,
  schema: wbtPageSchema
});

const footer = defineCollection({
  name: 'Footer',
  pattern: 'footer.md',
  single: true,
  schema: s.object({
    brand: s.object({
      alt: s.string()
    }),
    body: s.markdown(),
    navigation: s.object({
      label: s.string(),
      links: s.array(
        s.object({
          href: href(),
          text: s.string()
        })
      )
    }),
    documents: s.object({
      label: s.string(),
      links: s.array(
        s.object({
          href: href(),
          text: s.string()
        })
      )
    }),
    contact: s.object({
      label: s.string(),
      email: s.object({
        label: s.string(),
        address: s.string()
      }),
      office: s.object({
        label: s.string(),
        address: s.string()
      })
    }),
    social: s.object({
      linkedin: s.object({
        ariaLabel: s.string(),
        href: href()
      }),
      facebook: s.object({
        ariaLabel: s.string(),
        href: href()
      }),
      github: s.object({
        ariaLabel: s.string(),
        href: href()
      }),
      discord: s.object({
        ariaLabel: s.string(),
        href: href()
      })
    }),
    additionalItems: s.array(s.string()),
    copyright: s.string(),
    privacyPolicy: s.object({
      href: href(),
      text: s.string()
    }),
    cookieSettings: s.object({
      text: s.string()
    })
  })
});

const cookieConsent = defineCollection({
  name: 'CookieConsent',
  pattern: 'cookie-consent.md',
  single: true,
  schema: s.object({
    ariaLabel: s.string(),
    acceptButton: s.object({
      ariaLabel: s.string(),
      text: s.string()
    }),
    denyButton: s.object({
      ariaLabel: s.string(),
      text: s.string()
    }),
    body: s.markdown()
  })
});

const openGraph = defineCollection({
  name: 'OpenGraph',
  pattern: 'open-graph.md',
  single: true,
  schema: s.object({
    title: s.string(),
    description: s.string(),
    siteName: s.string(),
    locale: s.string(),
    image: s.object({
      alt: s.string()
    })
  })
});

const twitterCard = defineCollection({
  name: 'TwitterCard',
  pattern: 'twitter-card.md',
  single: true,
  schema: s.object({
    title: s.string(),
    description: s.string(),
    image: s.object({
      alt: s.string()
    })
  })
});

const about = defineCollection({
  name: 'About',
  pattern: 'sections/about.md',
  single: true,
  schema: s.object({
    heading: s.string(),
    board: s.object({
      heading: s.string(),
      board: s.object({
        label: s.string(),
        members: s.array(
          s.object({
            name: s.string(),
            role: s.string(),
            image: s.string(),
            linkedin: s.object({
              href: href(),
              ariaLabel: s.string()
            })
          })
        )
      }),
      committee: s.object({
        label: s.string(),
        members: s.array(
          s.object({
            name: s.string(),
            role: s.string(),
            image: s.string(),
            linkedin: s.object({
              href: href(),
              ariaLabel: s.string()
            })
          })
        )
      })
    }),
    body: s.markdown()
  })
});

const syllabi = defineCollection({
  name: 'Syllabi',
  pattern: 'pages/syllabi.md',
  single: true,
  schema: s.object({
    heading: s.string(),
    body: s.markdown(),
    column: s.object({
      document: s.string(),
      type: s.string(),
      language: s.string()
    }),
    type: s.object({
      syllabus: s.string(),
      questions: s.string(),
      answers: s.string(),
      accreditation: s.string()
    }),
    downloadButton: s.object({
      text: s.string()
    }),
    certifications: s.array(
      s.object({
        code: s.string(),
        title: s.string(),
        github: s.string().optional(),
        documents: s.array(
          s.object({
            lang: s.string(),
            type: s.enum(['syllabus', 'questions', 'answers', 'accreditation']),
            file: href()
          })
        )
      })
    )
  })
});

const accreditation = defineCollection({
  name: 'Accreditation',
  pattern: 'sections/accreditation.md',
  single: true,
  schema: s.object({
    heading: s.string(),
    articles: s.array(
      s.object({
        id: s.string(),
        heading: s.string(),
        description: s.string()
      })
    ),
    steps: s.object({
      heading: s.string(),
      items: s.array(
        s.object({
          title: s.string(),
          description: s.string(),
          action: s
            .object({
              type: s.enum(['downloads', 'email']),
              downloads: s
                .array(
                  s.object({
                    label: s.string(),
                    href: href()
                  })
                )
                .optional(),
              address: s.string().optional()
            })
            .optional()
        })
      )
    }),
    accreditationRegistryCta: s.object({
      heading: s.string(),
      description: s.string(),
      button: s.object({
        text: s.string(),
        ariaLabel: s.string(),
        href: href()
      })
    }),
    body: s.markdown()
  })
});

const jsonLd = defineCollection({
  name: 'JsonLd',
  pattern: 'json-ld.md',
  single: true,
  schema: s.object({
    memberOf: s.string(),
    name: s.string(),
    sameAs: s.array(s.string()),
    contactPoint: s.array(
      s.object({
        email: s.string(),
        availableLanguage: s.array(s.string())
      })
    )
  })
});

const accreditationRegistry = defineCollection({
  name: 'AccreditationRegistry',
  pattern: 'pages/accreditation-registry.md',
  single: true,
  schema: s.object({
    heading: s.string(),
    body: s.markdown()
  })
});

const privacyPolicySchema = s.object({
  heading: s.string(),
  languageSwitch: s.object({
    href: href(),
    text: s.string(),
    lang: s.string()
  }),
  body: s.markdown()
});

const privacyPolicy = defineCollection({
  name: 'PrivacyPolicy',
  pattern: 'pages/privacy-policy.md',
  single: true,
  schema: privacyPolicySchema
});

const privacyPolicyEn = defineCollection({
  name: 'PrivacyPolicyEn',
  pattern: 'pages/privacy-policy-en.md',
  single: true,
  schema: privacyPolicySchema
});

const accreditationRegistryTrainers = defineCollection({
  name: 'AccreditationRegistryTrainers',
  pattern: 'pages/accreditation-registry/trainers.md',
  single: true,
  schema: s.object({
    heading: s.string(),
    emptyMessage: s.string(),
    activeLabel: s.string(),
    expiredLabel: s.string(),
    body: s.markdown(),
    filters: s.array(
      s.object({
        code: s.string(),
        text: s.string(),
        tooltip: s.string()
      })
    ),
    items: s.array(
      s.object({
        photo: s.string().optional(),
        name: s.string(),
        certifications: s.array(
          s
            .object({
              code: s.string(),
              dateFrom: s.isodate(),
              dateTo: s.isodate().optional()
            })
            .transform((cert) => ({
              ...cert,
              dateToLabel: cert.dateTo
                ? new Date(cert.dateTo).toLocaleDateString('pl-PL')
                : undefined
            }))
        ),
        linkedin: s
          .object({
            href: href(),
            ariaLabel: s.string()
          })
          .optional()
      })
    )
  })
});

const accreditationRegistryProviders = defineCollection({
  name: 'AccreditationRegistryProviders',
  pattern: 'pages/accreditation-registry/providers.md',
  single: true,
  schema: s.object({
    heading: s.string(),
    emptyMessage: s.string(),
    activeLabel: s.string(),
    expiredLabel: s.string(),
    body: s.markdown(),
    filters: s.array(
      s.object({
        code: s.string(),
        text: s.string(),
        tooltip: s.string()
      })
    ),
    items: s.array(
      s.object({
        name: s.string(),
        logo: s.string().optional(),
        certifications: s.array(
          s
            .object({
              code: s.string(),
              dateFrom: s.isodate(),
              dateTo: s.isodate().optional()
            })
            .transform((cert) => ({
              ...cert,
              dateToLabel: cert.dateTo
                ? new Date(cert.dateTo).toLocaleDateString('pl-PL')
                : undefined
            }))
        ),
        website: s
          .object({
            href: href(),
            ariaLabel: s.string()
          })
          .optional()
      })
    )
  })
});

const materialAuthor = s.object({
  name: s.string(),
  website: s
    .object({
      href: href(),
      ariaLabel: s.string()
    })
    .optional(),
  linkedin: s
    .object({
      href: href(),
      ariaLabel: s.string()
    })
    .optional()
});

const accreditationRegistryMaterials = defineCollection({
  name: 'AccreditationRegistryMaterials',
  pattern: 'pages/accreditation-registry/materials.md',
  single: true,
  schema: s.object({
    heading: s.string(),
    emptyMessage: s.string(),
    body: s.markdown(),
    items: s.array(
      s.object({
        name: s.string(),
        languages: s.array(s.string()),
        author: s
          .union([materialAuthor, s.array(materialAuthor).min(1)])
          .transform((author) => (Array.isArray(author) ? author : [author])),
        dateFrom: s.isodate().transform((d) => new Date(d).toLocaleDateString('pl-PL'))
      })
    )
  })
});

export default defineConfig({
  root: 'content',
  markdown: {
    rehypePlugins: [
      [rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }],
      rehypeBasePath
    ]
  },
  collections: {
    announcement,
    navbar,
    hero,
    about,
    accreditation,
    featuredContent,
    join,
    istqbPortfolio,
    irebPortfolio,
    istqbDictionary,
    irebDictionary,
    istqbScr,
    irebScr,
    scrPage,
    wbtPoland2026Page,
    wbtFinal2026Page,
    syllabi,
    footer,
    cookieConsent,
    openGraph,
    twitterCard,
    jsonLd,
    accreditationRegistry,
    accreditationRegistryTrainers,
    accreditationRegistryProviders,
    accreditationRegistryMaterials,
    privacyPolicy,
    privacyPolicyEn
  }
});
