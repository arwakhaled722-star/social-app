//contract for cloud 
//dependency inversion
import "multer"
export interface ICloudProvider {
    // return Key/id/url
    uploadFile(file: Express.Multer.File, path: string): Promise<string>;

    deleteFile(key: string): Promise<void>;

    getFile(key: string): Promise<Buffer>;

    generatePresignedUrl(file: Partial<Express.Multer.File>, path: string): Promise<string>;
}