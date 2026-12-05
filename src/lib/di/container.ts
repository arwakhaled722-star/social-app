import {container} from "tsyringe";
import { UserService } from "../../app/user/service/user.service";
import { UserController } from "../../app/user/controller/user.controller";
import { UserRepository } from "../../app/user/repository/user.repository";
import { PostService } from "../../app/post/service/post.service";
import { PostController } from "../../app/post/controller/post.controller";
import { PostRepository } from "../../app/post/repository/post.repository";
import { TOKENS } from "./tokens";
import { cacheProvider } from "../cache/init";
import { S3CloudProvider } from "../../pkg/cloud/s3.cloud";
import { NodemailerProvider } from "../../pkg/notification/nodemailer";
import { FirebaseProvider } from "../../pkg/notification/firebase";
import { MailjetProvider } from "../../pkg/notification/mailjet";
import { AuthService } from "../../app/auth/service/auth.service";
import { AuthController } from "../../app/auth/controller/auth.controller";
import { AuthRepository } from "../../app/auth/repository/auth.repository";
import { firebaseProvider } from "../notification/init";
import { CommentService } from "../../app/comment/service/comment.service";
import { CommentController } from "../../app/comment/controller/comment.controller";
import { CommentRepository } from "../../app/comment/repository/comment.repository";

//services
container.registerSingleton(TOKENS.UserService,UserService);
container.registerSingleton(TOKENS.PostService,PostService);
container.registerSingleton(TOKENS.AuthService,AuthService);
container.registerSingleton(TOKENS.PostService, PostService);
container.registerSingleton(TOKENS.CommentService, CommentService);
//controller
container.registerSingleton(TOKENS.UserController,UserController);
container.registerSingleton(TOKENS.PostController,PostController);
container.registerSingleton(TOKENS.AuthController,AuthController);
container.registerSingleton(TOKENS.PostController, PostController);
container.registerSingleton(TOKENS.CommentController, CommentController);
//Repositories
container.registerSingleton(TOKENS.UserRepository,UserRepository);
container.registerSingleton(TOKENS.PostRepository,PostRepository);
container.registerSingleton(TOKENS.AuthRepository,AuthRepository);
container.registerSingleton(TOKENS.PostRepository, PostRepository);
container.registerSingleton(TOKENS.CommentRepository, CommentRepository);
//utils
container.registerInstance(TOKENS.CacheProvider,cacheProvider);
container.registerInstance(TOKENS.CloudProvider,S3CloudProvider);
container.registerInstance(TOKENS.NodemailerProvider,NodemailerProvider);
container.registerInstance(TOKENS.MailjetProvider,MailjetProvider);
container.registerInstance(TOKENS.FirebaseProvider,FirebaseProvider);
container.registerInstance(TOKENS.FirebaseProvider,firebaseProvider);

export default container;
