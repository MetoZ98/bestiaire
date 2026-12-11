<script setup>
import CreatureCard from "./CreatureCard.vue";
</script>

<template>
  <div class="lg:col-span-2">
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">
        6 créatures à l'affiche
      </p>
    </div>

    <div class="grid gap-8 sm:grid-cols-2">
      <creature-card />
      <creature-card />
      <creature-card />
      <creature-card />
      <creature-card />
      <creature-card />
    </div>
  </div>
</template>
