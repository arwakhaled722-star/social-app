export const TOKENS = {
    UserService: Symbol("UserService"),
    PostService: Symbol("PostService"),
    AuthService: Symbol("AuthService"),
    CommentService: Symbol("CommentService"),

    UserController: Symbol("UserController"),
    PostController: Symbol("PostController"),
    AuthController: Symbol("AuthController"),
    CommentController: Symbol("CommentController"),

    UserRepository: Symbol("UserRepository"),
    PostRepository: Symbol("PostRepository"),
    AuthRepository: Symbol("AuthRepository"),
    CommentRepository: Symbol("CommentRepository"),

    CloudProvider: Symbol("CloudProvider"),
    CacheProvider: Symbol("CacheProvider"),
    NodemailerProvider: Symbol("NodemailerProvider"),
    MailjetProvider: Symbol("MailjetProvider"),
    FirebaseProvider: Symbol("FirebaseProvider"),
};