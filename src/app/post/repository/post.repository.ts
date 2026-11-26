import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { IPost, post } from "../model/post.model";

class PostRepository extends AbstractRepository<IPost>{
    constructor(){
        super(post);
    }
}
export default new PostRepository();