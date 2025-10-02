export default async function BlogDetails ({params} : {params : {slug : string}}) {
    const {slug} = params;
    return(<div>this is page number {slug}</div>)
}