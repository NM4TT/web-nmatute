<script lang="ts">
  import type { WorkExperienceItemType } from '#lib/types';

  export let data: WorkExperienceItemType = {
      name: "Tech Corp",
      role: "Software Developer",
      start: "January 20**",
      end: "Present",
      tasks: [
          "Task 1",
          "Task 2",
          "Task 3"
      ],
      difference: "",
  };

  const isPresent = (value?: string): boolean => {
      const normalized = value?.toLowerCase() || '';
      return normalized === 'present' || normalized === 'presente';
  };
</script>

<article class="mb-12 group animate-fade-in-up">
    <header class="flex flex-col md:flex-row md:items-baseline justify-between mb-4 border-b border-secondary/10 pb-2">
        <h3 class="font-display text-2xl font-extrabold">{data.name}</h3>
        <div class="flex items-center gap-3">
            {#if !(data.roles && data.roles.length > 0)}
                <div class="font-mono text-sm text-secondary tracking-tight">
                    <span>{data.start}</span>
                    <span class="mx-1">—</span>
                    <span class={isPresent(data.end) ? 'text-secondary font-bold' : ''}>
                        {data.end || 'Present'}
                    </span>
                </div>
            {/if}
            {#if data.difference}
                <span class="font-sans text-[11px] uppercase font-black tracking-wider px-3 py-1 rounded-md bg-secondary shadow-sm flex items-center" style="color: var(--bg-base);">
                    {data.difference}
                </span>
            {/if}
        </div>
    </header>

    {#if data.roles && data.roles.length > 0}
        <ol class="relative pl-6">
            {#each data.roles as roleItem, index}
                <li class="relative pb-5 last:pb-0">
                    {#if index < data.roles.length - 1}
                        <span
                            class="absolute -left-[20px] top-[14px] -bottom-[14px] w-0.5 bg-secondary/20"
                            aria-hidden="true"
                        ></span>
                    {/if}
                    <span
                        class="absolute -left-[24px] top-[9px] z-10 h-2.5 w-2.5 rounded-full {index === 0 ? 'bg-secondary' : 'border-2 border-secondary/50'}"
                        style={index === 0 ? '' : 'background-color: var(--bg-base);'}
                        aria-hidden="true"
                    ></span>
                    <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 {roleItem.tasks && roleItem.tasks.length > 0 ? 'mb-3' : ''}">
                        <h4 class="font-sans text-lg font-bold tracking-normal">{roleItem.role}</h4>
                        <div class="font-mono text-sm text-secondary tracking-tight shrink-0 whitespace-nowrap sm:inline-grid sm:grid-cols-[8ch_auto_8ch] sm:items-baseline">
                            <span>{roleItem.start}</span>
                            <span class="mx-1 sm:mx-1.5 sm:text-center">—</span>
                            <span class="sm:text-left {isPresent(roleItem.end) ? 'text-secondary font-bold' : ''}">
                                {roleItem.end || 'Present'}
                            </span>
                        </div>
                    </div>
                    {#if roleItem.tasks && roleItem.tasks.length > 0}
                        <ul class="space-y-3">
                            {#each roleItem.tasks as task}
                                <li class="flex items-start">
                                    <span class="mt-1.5 mr-3 h-1.5 w-1.5 rounded-full bg-secondary shrink-0"></span>
                                    <span class="leading-relaxed">{task}</span>
                                </li>
                            {/each}
                        </ul>
                    {/if}
                </li>
            {/each}
        </ol>

        {#if data.tasks && data.tasks.length > 0}
            <div class="mt-5 space-y-3">
                <ul class="space-y-3">
                    {#each data.tasks as task}
                        <li class="flex items-start">
                            <span class="mt-1.5 mr-3 h-1.5 w-1.5 rounded-full bg-secondary shrink-0"></span>
                            <span class="leading-relaxed">{task}</span>
                        </li>
                    {/each}
                </ul>
            </div>
        {/if}
    {:else}
        <div class="flex items-center gap-2 mb-4">
            <span class="text-sm font-semibold uppercase tracking-widest opacity-60">Role:</span>
            <span class="text-lg font-bold">{data.role}</span>
        </div>

        {#if data.tasks && data.tasks.length > 0}
            <div class="space-y-3">
                <ul class="space-y-3">
                    {#each data.tasks as task}
                        <li class="flex items-start">
                            <span class="mt-1.5 mr-3 h-1.5 w-1.5 rounded-full bg-secondary shrink-0"></span>
                            <span class="leading-relaxed">{task}</span>
                        </li>
                    {/each}
                </ul>
            </div>
        {/if}
    {/if}
</article>