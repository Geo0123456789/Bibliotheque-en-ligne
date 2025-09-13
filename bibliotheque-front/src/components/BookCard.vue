<template>
  <div class="card h-100">
    <div class="card-body">
      <h5 class="card-title">{{ book.title }}</h5>
      <p class="card-text">Auteur : {{ book.author }}</p>
      <router-link :to="`/books/${book.id}`" class="btn btn-primary">Voir</router-link>
    </div>
  </div>
</template>

<script>
export default {
  props: ['book']
}
</script>
