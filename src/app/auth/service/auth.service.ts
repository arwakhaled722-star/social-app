import { generateOTPCode } from "../../../lib/utils/otp";

import {
    userAlreadyExists,
    userNotExist,
    userAlreadyVerified
} from "../../user/errors";

import {
    RegisterDto,
    VerfifyAccountDto,
    SendOtpDto
} from "../dto";

import userRepository from "../../user/repository/user.repository";

import { Provider, Gender } from "../enum/enum";

import { hashPassword } from "../utils/hash";

import { cacheProvider } from "../../../lib/cache/init";

import { toSeconds } from "../../../pkg/utils/time/time";

import { mailjetProvider } from "../../../lib/email/init";

import { MailProvider } from "../../../pkg/email/mail.interface";

import { invalidCode, otpExpired } from "../errors";


export class AuthService {

    private readonly sendOtpKey = "otp:";
    private readonly twoStepVerificationKey = "2-step-verification:";

    private readonly userRepository = userRepository;

    private readonly mailProvider: MailProvider;

    constructor() {
        this.mailProvider = mailjetProvider;
    }


    // 1. REGISTER
    register = async (registerDto: RegisterDto) => {

        // Check user existence
        const userExist = await this.userRepository.findByEmail(
            registerDto.email
        );

        if (userExist) throw userAlreadyExists;

        // Hash password
        const hashedPassword = await hashPassword(registerDto.password);

        // Create user
       const createdUser = await this.userRepository.create({
           userName: registerDto.userName,
           email: registerDto.email,
           password: hashedPassword,
           provider: Provider.LOCAL,
           gender: registerDto.gender ?? Gender.MALE,
           isTwoStepEnabled: false
});

        // Generate OTP
        const code = generateOTPCode();

        // Save OTP for 3 minutes
        await cacheProvider.set(
            `${this.sendOtpKey}${createdUser._id.toString()}`,
            code,
            toSeconds(3, "minutes")
        );

        // Send verification email
        await this.mailProvider.send(
            registerDto.email,
            "Verify your account",
            `<h1>Your verification code is: ${code}</h1>`
        );

        // Return safe user
        const { password, ...safeUser } = createdUser.toObject();

        return safeUser;
    };


    // 2. VERIFY ACCOUNT
    verifyAccount = async (
        verifyAccountDto: VerfifyAccountDto
    ) => {

        // Find user
        const user = await this.userRepository.findByEmail(
            verifyAccountDto.email
        );

        if (!user) throw userNotExist;

        // Check verification status
        if (user.isVerified) throw userAlreadyVerified;

        // Get OTP
        const cacheCode = await cacheProvider.get(
            `${this.sendOtpKey}${user._id.toString()}`
        );

        if (!cacheCode) throw otpExpired;

        // Compare OTP
        if (cacheCode !== verifyAccountDto.code) {
            throw invalidCode;
        }

        // Update user
        await this.userRepository.update(
            { email: verifyAccountDto.email },
            { isVerified: true }
        );

        // Delete OTP
        await cacheProvider.del(
            `${this.sendOtpKey}${user._id.toString()}`
        );

        return {
            message: "Account verified successfully"
        };
    };


    // 3. ENABLE TWO-STEP VERIFICATION
    enableTwoStepVerification = async (
        sendOtpDto: SendOtpDto
    ) => {

        // Find user
        const user = await this.userRepository.findByEmail(
            sendOtpDto.email
        );

        if (!user) throw userNotExist;

        // Account must be verified
        if (!user.isVerified) {
            throw new Error("Please verify your account first");
        }

        // Check if already enabled
        if (user.isTwoStepEnabled) {
            throw new Error("Two-step verification is already enabled");
        }

        // Generate OTP
        const code = generateOTPCode();

        // Save OTP for 3 minutes
        await cacheProvider.set(
            `${this.twoStepVerificationKey}${user._id.toString()}`,
            code,
            toSeconds(3, "minutes")
        );

        // Send OTP
        await this.mailProvider.send(
            sendOtpDto.email,
            "Enable Two-Step Verification",
            `<h1>Your verification code is: ${code}</h1>`
        );

        return {
            message: "Two-step verification code sent successfully"
        };
    };


    // 4. VERIFY TWO-STEP CODE
    verifyTwoStepCode = async (
        verifyAccountDto: VerfifyAccountDto
    ) => {

        // Find user
        const user = await this.userRepository.findByEmail(
            verifyAccountDto.email
        );

        if (!user) throw userNotExist;

        // Check if already enabled
        if (user.isTwoStepEnabled) {
            throw new Error("Two-step verification is already enabled");
        }

        // Get OTP
        const cacheCode = await cacheProvider.get(
            `${this.twoStepVerificationKey}${user._id.toString()}`
        );

        if (!cacheCode) throw otpExpired;

        // Compare OTP
        if (cacheCode !== verifyAccountDto.code) {
            throw invalidCode;
        }

        // Activate two-step verification
        await this.userRepository.update(
            { email: verifyAccountDto.email },
            { isTwoStepEnabled: true }
        );

        // Delete OTP
        await cacheProvider.del(
            `${this.twoStepVerificationKey}${user._id.toString()}`
        );

        return {
            message: "Two-step verification enabled successfully"
        };
    };

}

    async verifyLoginOtp(email: string, code: string) {
        const user = await authRepository.checkUserExistsByEmail(email);
        if (!user) throw userNotExist;

        if (user.isBanned) {
            throw new AppError('Your account has been banned', 403);
        }

        const otp = await otpRepository.getOtpByEmail(email);
        if (!otp) throw otpExpired;

        // check OTP expiration
        if (otp.expiresAt < new Date()) {
            await otpRepository.deleteOTPsByEmail(email);
            throw otpExpired;
        }

        // check OTP code
        if (otp.code !== code) throw invalidCode;

        // delete OTP after successful verification
        await otpRepository.deleteOTPsByEmail(email);

        // generate login token
        return generateToken({
            id: user._id,
            name: user.name
        });
    }
async sendOtp(email) {
    // 1. Check user existence
    const user = await authRepository.checkUserExistsByEmail(email);
    if (!user) throw userNotExist;

    // 2. Delete old OTPs
    await otpRepository.deleteOTPsByEmail(email);

    // 3. Generate new OTP
    const code = generateOTPCode();

    // 4. Save OTP
    await otpRepository.createOTP({
        code: code,
        email: email,
        expiresAt: new Date(Date.now() + toMs(3, 'minutes'))
    });

    // 5. Send OTP
    await sendEmail(
        email,
        'Reset Password',
        `<h1>Your password reset code is: ${code}</h1>`
    );
}
 async resetPassword(email, code, newPassword) {

    // 1. Check user existence
    const user = await authRepository.checkUserExistsByEmail(email);
    if (!user) throw userNotExist;

    // 2. Get OTP
    const otp = await otpRepository.getOtpByEmail(email);
    if (!otp) throw otpExpired;

    // 3. Check OTP expiration
    if (otp.expiresAt < new Date()) {
        await otpRepository.deleteOTPsByEmail(email);
        throw otpExpired;
    }

    // 4. Check OTP code
    if (otp.code !== code) throw invalidCode;

    // 5. Hash new password
    const hashedPassword = await hashPassword(newPassword);

    // 6. Update password
    await userRepository.updateUserByEmail(email, {
        password: hashedPassword
    });

    // 7. Delete OTP
    await otpRepository.deleteOTPsByEmail(email);
}
 async loginWithGoogle(idToken){
    //1.verify idToken
     const payload=await verifyGoogleToken(idToken);
    //2.check user existence 
    const user =await authRepository.checkUserExistsByEmail(payload.email);
    //3.if exists >>generate token
    if (user) {
    if (user.isBanned) {
        throw new AppError('Your account has been banned', 403);
    }

    return generateToken({
        id: user._id,
        email: user.email,
    });
}
    //4. if not exists>>createuser>>generate token
    const createdUser=await authRepository.createUser({
        name:payload.name,
        email:payload.email,
        provider:'google',
        isVerified:true,
    });
    return generateToken({
        id:createdUser._id,
        email:createdUser.email,
    });
}