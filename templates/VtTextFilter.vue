<template>
    <!-- `props.search(...)` returns the (debounced) handler, so it is bound as the listener rather than called in the template -->
    <input
            :onKeyup="props.search(props.debounce)"
            :class="props.theme.input"
            :name="props.name"
            type="text"
            :placeholder="props.display('filterBy', {column: props.getHeading(props.column)})"
            autocomplete="off"
    />
</template>

<script>
    export default {
        name: "MyTextFilter",
        props: ['props']
    }
</script>
