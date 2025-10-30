import axios from "axios"
import { useEffect, useState } from "react"
import { PostDesign } from "../PostDesign"
import { CreatePost } from "../CreatePost/CreatePost"

export const API__ENDPOINT = "https://dummyjson.com/posts"
export const Post = () => {
    const [post, setPost] = useState([])
    const getPost = async () => {
        try{
            const { data } = await axios.get(API__ENDPOINT)
            setPost(data?.posts ?? [])
        }catch(e){
            console.log(e)
        }
    }
    useEffect(() => {getPost()}, [])
    return <>
    <h2>Post</h2>
    <CreatePost />
    {post.map((e) => (
        <PostDesign postes = {e} />
        /**/
    ))}
    </>
}