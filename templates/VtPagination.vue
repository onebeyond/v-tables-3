<template>
        <pagination
                :options="props.optionsObj"
                :records="props.records"
                :per-page="props.perPage"
                :model-value="props.page"
                @update:model-value="page => props.setPage(page)"/>
</template>

<script>
    import Pagination from '@onebeyond/v-tables-3/compiled/components/pagination/Pagination'

    export default {
        name: "MyPagination",
        components: {
            Pagination
        },
        props: ['props']
    }
</script>
