<template>
  <div>
    <h2>Livres disponibles</h2>
    <div class="row">
      <BookCard v-for="book in books" :key="book.id" :book="book" class="col-md-4 mb-3" />
    </div>
  </div>
</template>

<script>
import BookCard from '../components/BookCard.vue'
export default {
  components: { BookCard },
  data() {
    return {
      books: [
        { id: 1, title: '1984', author: 'George Orwell' },
        { id: 2, title: 'Le Petit Prince', author: 'Saint-Exupéry' }
      ]
    }
  }
}
</script>
