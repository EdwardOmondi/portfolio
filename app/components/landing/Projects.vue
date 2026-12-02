<script setup lang="ts">
const { data: projects } = await useAsyncData('index-featured-projects', () =>
  queryCollection('projects').where('featured', '=', true).order('date', 'DESC').limit(5).all()
)
</script>

<template>
  <UPageSection
    v-if="projects?.length"
    title="Selected Work"
    description="A few of the platforms I've designed and built. Each links to a short case study."
    :ui="{
      container: 'px-0 pt-0! sm:gap-6 lg:gap-8',
      title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium',
      description: 'text-left mt-2 text-sm sm:text-md lg:text-sm text-muted'
    }"
  >
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <UPageCard
        v-for="project in projects"
        :key="project.path"
        :to="project.path"
        :title="project.title"
        :description="project.client || project.role"
        variant="ghost"
        spotlight
        class="group"
        :ui="{ description: 'line-clamp-2' }"
      >
        <img
          v-if="project.image"
          :src="project.image"
          :alt="`Screenshot of ${project.title}`"
          loading="lazy"
          width="1470"
          height="980"
          class="w-full aspect-[3/2] object-cover object-top rounded-lg ring ring-default"
        >
        <template #footer>
          <span class="text-sm text-primary flex items-center">
            Read case study
            <UIcon
              name="i-lucide-arrow-right"
              class="size-4 text-primary transition-all opacity-0 group-hover:translate-x-1 group-hover:opacity-100"
            />
          </span>
        </template>
      </UPageCard>
    </div>
    <div>
      <UButton
        to="/projects"
        label="See all projects"
        color="neutral"
        variant="outline"
        trailing-icon="i-lucide-arrow-right"
      />
    </div>
  </UPageSection>
</template>
