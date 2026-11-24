<script setup lang="ts">
const { data: page } = await useAsyncData('projects-page', () => {
  return queryCollection('pages').path('/projects').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { data: rawProjects } = await useAsyncData('projects', () => {
  return queryCollection('projects').all()
})

const projects = computed(() => {
  if (rawProjects.value) {
    return [...rawProjects.value].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    )
  }
  return []
})

const { global } = useAppConfig()

useSeoMeta({
  title: page.value?.seo?.title || page.value?.title,
  ogTitle: page.value?.seo?.title || page.value?.title,
  description: page.value?.seo?.description || page.value?.description,
  ogDescription: page.value?.seo?.description || page.value?.description
})
</script>

<template>
  <UPage v-if="page">
    <UPageHero
      :title="page.title"
      :description="page.description"
      :links="page.links"
      :ui="{
        title: 'mx-0! text-left',
        description: 'mx-0! text-left',
        links: 'justify-start'
      }"
    >
      <template #links>
        <div
          v-if="page.links"
          class="flex items-center gap-2"
        >
          <UButton
            :label="page.links[0]?.label"
            :to="global.meetingLink"
            v-bind="page.links[0]"
          />
          <UButton
            :to="`mailto:${global.email}`"
            v-bind="page.links[1]"
          />
        </div>
      </template>
    </UPageHero>
    <UPageSection
      :ui="{
        container: 'pt-0!'
      }"
    >
      <div class="flex flex-col gap-12">
        <Motion
          v-for="(project, index) in projects"
          :key="project.title"
          :initial="{ opacity: 0, transform: 'translateY(10px)' }"
          :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
          :transition="{ delay: 0.1 }"
          :in-view-options="{ once: true }"
        >
          <UPageCard
            :title="project.title"
            :description="project.description"
            :to="project.url"
            :target="project.url ? '_blank' : undefined"
            variant="ghost"
            :orientation="project.image ? 'horizontal' : 'vertical'"
            :reverse="index % 2 === 1"
            class="group"
            :ui="{
              wrapper: 'max-sm:order-last'
            }"
            :spotlight="!!project.url"
            icon="i-lucide-app-window"
          >
            <template #leading>
              <div class="flex items-center gap-2">
                <span class="text-sm text-muted">
                  {{ new Date(project.date).getFullYear() }}
                </span>
                <UBadge
                  v-if="project.status === 'in-progress'"
                  label="In progress"
                  color="warning"
                  variant="subtle"
                  size="sm"
                />
                <span
                  v-if="project.client"
                  class="text-sm text-muted"
                >
                  · {{ project.client }}
                </span>
              </div>
            </template>
            <template #footer>
              <div class="flex flex-col gap-3">
                <p
                  v-if="project.role"
                  class="text-sm text-toned"
                >
                  {{ project.role }}
                </p>
                <div
                  v-if="project.tags?.length"
                  class="flex flex-wrap gap-1.5"
                >
                  <UBadge
                    v-for="tag in project.tags"
                    :key="tag"
                    :label="tag"
                    color="neutral"
                    variant="outline"
                    size="sm"
                  />
                </div>
                <ULink
                  v-if="project.url"
                  :to="project.url"
                  target="_blank"
                  class="text-sm text-primary flex items-center"
                >
                  View Project
                  <UIcon
                    name="i-lucide-arrow-right"
                    class="size-4 text-primary transition-all opacity-0 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </ULink>
              </div>
            </template>
            <img
              v-if="project.image"
              :src="project.image"
              :alt="`Screenshot of ${project.title}`"
              loading="lazy"
              width="1470"
              height="980"
              class="object-cover object-top w-full aspect-[3/2] rounded-lg ring ring-default"
            >
          </UPageCard>
        </Motion>
      </div>
    </UPageSection>
  </UPage>
</template>
