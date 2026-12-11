<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useBestiaryStore } from "@/stores/bestiary";

const name = ref("");
const type = ref("Lac");
const hp = ref("");
const attack = ref("");
const defense = ref("");
const legend = ref("");

const { summon } = useBestiaryStore();
const router = useRouter();

const submitted = ref(false);

const nameError = computed(() =>
  name.value.trim().length < 2 || name.value.trim().length > 30
    ? "Le nom doit faire entre 2 et 30 caractères."
    : "",
);
const hpError = computed(() =>
  hp.value === "" || hp.value < 1 || hp.value > 200
    ? "Les PV doivent être entre 1 et 200."
    : "",
);
const attackError = computed(() =>
  attack.value === "" || attack.value < 0 || attack.value > 50
    ? "L'attaque doit être entre 0 et 50."
    : "",
);
const defenseError = computed(() =>
  defense.value === "" || defense.value < 0 || defense.value > 50
    ? "La défense doit être entre 0 et 50."
    : "",
);
const legendError = computed(() =>
  legend.value.length > 80 ? "La légende fait 80 caractères au maximum." : "",
);

const isValid = computed(
  () =>
    !nameError.value &&
    !hpError.value &&
    !attackError.value &&
    !defenseError.value &&
    !legendError.value,
);

function submit() {
  submitted.value = true;
  if (!isValid.value) return;
  summon({
    name: name.value.trim(),
    type: type.value,
    hp: hp.value,
    attack: attack.value,
    defense: defense.value,
    legend: legend.value.trim(),
  });
  router.push("/");
}
</script>

<template>
  <form
    @submit.prevent="submit"
    class="paper relative space-y-6 border-[6px] border-double border-encre p-7 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]"
  >
    <span
      class="absolute -top-5 right-4 rotate-6 border-4 border-sang bg-papier px-3 py-1 font-display text-xl tracking-widest text-sang"
      >DOSSIER CONFIDENTIEL</span
    >

    <div>
      <label for="nom" class="block font-display text-xl tracking-widest"
        >Nom</label
      >
      <input
        id="nom"
        v-model="name"
        type="text"
        placeholder="Ex. : L'Ombre du ponton"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      />
      <p v-if="submitted && nameError" class="mt-1 text-base text-sang">
        ⚠ {{ nameError }}
      </p>
    </div>

    <div>
      <label for="type" class="block font-display text-xl tracking-widest"
        >Type</label
      >
      <select
        id="type"
        v-model="type"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
      >
        <option>Lac</option>
        <option>Marais</option>
        <option>Spectre</option>
        <option>Bête</option>
        <option>Savant</option>
      </select>
    </div>

    <div class="grid grid-cols-3 gap-4">
      <div>
        <label for="pv" class="block font-display text-xl tracking-widest"
          >♥ PV</label
        >
        <input
          id="pv"
          v-model="hp"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="submitted && hpError" class="mt-1 text-base text-sang">
          ⚠ {{ hpError }}
        </p>
      </div>
      <div>
        <label for="atk" class="block font-display text-xl tracking-widest"
          >♠ Attaque</label
        >
        <input
          id="atk"
          v-model="attack"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="submitted && attackError" class="mt-1 text-base text-sang">
          ⚠ {{ attackError }}
        </p>
      </div>
      <div>
        <label for="def" class="block font-display text-xl tracking-widest"
          >♦ Défense</label
        >
        <input
          id="def"
          v-model="defense"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="submitted && defenseError" class="mt-1 text-base text-sang">
          ⚠ {{ defenseError }}
        </p>
      </div>
    </div>

    <div>
      <label for="legende" class="block font-display text-xl tracking-widest"
        >Légende (facultatif)</label
      >
      <textarea
        id="legende"
        v-model="legend"
        rows="3"
        placeholder="Une phrase qui fait frissonner…"
        class="w-full border-2 border-encre/40 bg-transparent px-2 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      ></textarea>
      <p v-if="submitted && legendError" class="mt-1 text-base text-sang">
        ⚠ {{ legendError }}
      </p>
    </div>

    <div class="flex flex-wrap items-center gap-5">
      <button
        type="submit"
        class="border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110"
      >
        ☠ Invoquer
      </button>
      <a href="#/" class="text-encre/70 hover:text-sang"
        >← Retour au bestiaire</a
      >
    </div>
  </form>
</template>
