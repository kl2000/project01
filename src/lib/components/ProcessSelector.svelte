<script>
  let steps = [
    {
      title: 'Strategy',
      desc: 'At Tattoo Digital, there is no fake hustle. Every project starts with a plan, informed by in-depth discovery and built on strategy.',
      summaries: [
        { title: '01. Research', text: 'We analyze audiences, define requirements, and ensure seamless UX.' },
        { title: '02. UX Strategy', text: 'We apply business models and persona data to craft journeys.' },
        { title: '03. Planning', text: 'We define site architecture, features, and content needs.' }
      ]
    },
    {
      title: 'Design',
      desc: 'We translate strategy into beautiful, usable designs — wireframes, prototypes, and visual systems that delight users and meet business goals.',
      summaries: [
        { title: '01. Research', text: 'We validate requirements with low-fi testing and stakeholder reviews.' },
        { title: '02. UX Strategy', text: 'We create wireframes and flows that prioritize conversion and clarity.' },
        { title: '03. Planning', text: 'We produce a visual system and design tokens for consistent UI.' }
      ]
    },
    {
      title: 'Development',
      desc: 'Engineering the designs into reliable, fast, accessible frontends and scalable backends — production-ready code with CI and testing.',
      summaries: [
        { title: '01. Research', text: 'We audit performance and accessibility to inform engineering decisions.' },
        { title: '02. UX Strategy', text: 'We build components and interactions that match the design intent.' },
        { title: '03. Planning', text: 'We set up CI, testing, and deploy workflows for stable releases.' }
      ]
    },
    {
      title: 'Results',
      desc: 'We measure outcomes, refine the product, and deliver business impact — more conversions, faster performance, and happier users.',
      summaries: [
        { title: '01. Research', text: 'We analyze analytics and user feedback to identify improvement areas.' },
        { title: '02. UX Strategy', text: 'We iterate on journeys to improve conversion and retention.' },
        { title: '03. Planning', text: 'We define tracking, experiments, and a roadmap for future growth.' }
      ]
    }
  ];

  let active = steps[0].title;
  $: current = steps.find(s => s.title === active) || steps[0];

  const IMG_DESKTOP = '/images/strategy_1920x1251.webp';
  const IMG_MED = '/images/strategy_1024x667.webp';
  const IMG_SMALL = '/images/strategy_750x489.webp';
  const IMG_ALT = 'Strategy';
</script>

<hr class="max-w-design mx-auto hidden lg:block" />

<section class="py-4 lg:py-20">
  <div class="max-w-design mx-auto lg:grid lg:grid-cols-[24%,1fr] lg:gap-12 lg:items-start lg:px-[15px]">

    <div class="order-1 lg:order-2">
      <picture class="mb-8 lg:hidden">
        <source srcset="{IMG_SMALL}" media="(max-width: 767px)" type="image/webp" />
        <source srcset="{IMG_MED}" media="(min-width: 768px)" type="image/webp" />
        <img src="{IMG_DESKTOP}" alt="{IMG_ALT}" class="w-full h-full" loading="eager" width="1920" height="1251" />
      </picture>

      <div class="px-[15px] pt-[50px]">
        <h2 class="process-heading">
          Our Process: <span class="text-brand-yellow lg:hidden">{current.title}</span>
        </h2>

        <p class="mt-4 leading-relaxed lg:hidden">
          {current.desc}
        </p>

        <div class="mt-8 lg:hidden md:-mx-4">
          <div class="overflow-x-auto scrollbar-black">
            <ul class="flex gap-4 min-w-max" role="tablist" aria-label="Our process" style="">
              {#each steps as step}
                <li role="presentation" class="snap-start shrink-0">
                  <button
                    role="tab"
                    aria-selected={active === step.title}
                    tabindex={active === step.title ? '0' : '-1'}
                    class="font-mono font-medium rounded-full h-12 px-6 flex items-center justify-center text-sm uppercase tracking-wide transition border-2 whitespace-nowrap
                           hover:bg-brand-yellow hover:text-black hover:border-transparent
                           {active === step.title ? 'bg-brand-yellow text-black border-transparent' : 'border-white font-medium'}"
                    on:click={() => (active = step.title)}
                  >
                    {step.title}
                  </button>
                </li>
              {/each}
            </ul>
          </div>
        </div>

        <div class="mt-8 hidden lg:grid lg:grid-cols-[30%,1fr] gap-8">
          <picture>
            <source srcset="{IMG_SMALL}" media="(max-width: 767px)" type="image/webp" />
            <source srcset="{IMG_MED}" media="(min-width: 768px)" type="image/webp" />
            <img src="{IMG_DESKTOP}" alt="{IMG_ALT}" class="w-full h-full" width="1920" height="1251" />
          </picture>

          <div>
            <h2 class="process-heading">
              <span class="text-brand-yellow">{current.title}</span>
            </h2>
            <p>
              {current.desc}
            </p>
          </div>
        </div>

        <div class="mt-10 grid lg:grid-cols-3 gap-8 lg:pt-[75px]">
          {#each current.summaries as sum}
            <div>
              <h3 class="summary-heading pt-2 pb-5 border-b border-white">{sum.title}</h3>
              <p class="mt-8 summary">{sum.text}</p>
            </div>
          {/each}
        </div>
      </div>
    </div>

    <aside class="order-2 lg:order-1 lg:col-start-1 lg:row-span-3 hidden lg:block overflow-hidden pt-[75px]">
      <p class="mb-6 pills-heading">Our Process</p>
      <ul class="flex gap-[18.4px] min-w-max lg:flex-col lg:gap-[52px] lg:min-w-0" role="tablist" aria-label="Our process">
        {#each steps as step}
          <li role="presentation" class="snap-start">
            <button
              role="tab"
              aria-selected={active === step.title}
              tabindex={active === step.title ? '0' : '-1'}
              class="font-mono font-medium rounded-full
                     h-[clamp(50px,6vw,78px)]
                     px-[clamp(20px,4vw,40px)]
                     flex items-center justify-center
                     text-[clamp(14px,2vw,24px)] uppercase tracking-wide
                     transition border-2
                     hover:bg-brand-yellow hover:text-black hover:border-transparent
                     {active === step.title ? 'bg-brand-yellow text-black border-transparent' : 'border-white font-medium'}"
              on:click={() => (active = step.title)}
            >
              {step.title}
            </button>
          </li>
        {/each}
      </ul>
    </aside>
  </div>
</section>
