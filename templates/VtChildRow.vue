<template>
    <tr :class="`VueTables__child-row ${props.class}`">
        <td :colspan="props.colspan">
            <child-content :content="props.childRow"/>
        </td>
    </tr>
</template>

<script>
    // `props.childRow` is what your `childRow` option or `child_row` slot renders for this row
    const ChildContent = ({content}) => content

    export default {
        name: "MyChildRow",
        props:['props'],
        components:{
            ChildContent
        }
    }
</script>
