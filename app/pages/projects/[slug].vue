<script setup lang="ts">
const route = useRoute()
// Static hosts redirect to a trailing slash; content paths and prerendered payload keys have none.
const path = route.path.replace(/\/+$/, '') || '/'

const { data: project } = await useAsyncData(path, () =>
  queryCollection('projects').path(path).first()
)
if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const { data: surround } = await useAsyncData(`${path}-surround`, () =>
  queryCollectionItemSurroundings('projects', path, {
    fields: ['description']
  }).order('date', 'DESC')
)

const title = project.value.seo?.title || project.value.title
const description = project.value.seo?.description || project.value.description

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description
})

// Projects without a screenshot fall back to the site's default OG image.
if (project.value.image) {
  defineOgImage('BlogPost', {}, { url: project.value.image })
}

const year = new Date(project.value.date).getFullYear()
</script>

<template>
  <UMain class="mt-20 px-2">
    <UContainer class="relative min-h-screen">
      <UPage v-if="project">
        <ULink
          to="/projects"
          class="text-sm flex items-center gap-1"
        >
          <UIcon name="i-lucide-chevron-left" />
          Projects
        </ULink>

        <header class="flex flex-col gap-4 mt-8 max-w-3xl mx-auto">
          <div class="flex flex-wrap items-center gap-2 text-sm text-muted">
            <span>{{ year }}</span>
            <template v-if="project.client">
              <span>·</span>
              <span>{{ project.client }}</span>
            </template>
            <UBadge
              v-if="project.status === 'in-progress'"
              label="In progress"
              color="warning"
              variant="subtle"
              size="sm"
            />
          </div>
          <h1 class="text-3xl sm:text-4xl font-medium text-highlighted text-pretty">
            {{ project.title }}
          </h1>
          <p class="text-muted text-pretty">
            {{ project.description }}
          </p>
          <p
            v-if="project.role"
            class="text-sm text-toned"
          >
            <span class="font-medium text-highlighted">My role:</span> {{ project.role }}
          </p>
          <div class="flex flex-wrap items-center gap-1.5">
            <UBadge
              v-for="tag in project.tags"
              :key="tag"
              :label="tag"
              color="neutral"
              variant="outline"
              size="sm"
            />
          </div>
          <div
            v-if="project.url"
            class="mt-2"
          >
            <UButton
              :to="project.url"
              target="_blank"
              label="Visit site"
              trailing-icon="i-lucide-arrow-up-right"
            />
          </div>
        </header>

        <img
          v-if="project.image"
          :src="project.image"
          :alt="`Screenshot of ${project.title}`"
          width="1470"
          height="980"
          class="mt-10 w-full max-w-4xl mx-auto rounded-lg ring ring-default object-cover object-top aspect-[3/2]"
        >

        <UPageBody class="max-w-3xl mx-auto">
          <ContentRenderer
            v-if="project.body"
            :value="project"
          />
          <div
            v-if="project.gallery?.length"
            class="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <img
              v-for="shot in project.gallery"
              :key="shot.src"
              :src="shot.src"
              :alt="shot.alt"
              loading="lazy"
              class="w-full rounded-lg ring ring-default"
            >
          </div>
          <UContentSurround :surround />
        </UPageBody>
      </UPage>
    </UContainer>
  </UMain>
</template>
