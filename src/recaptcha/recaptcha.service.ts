import { Injectable, InternalServerErrorException } from '@nestjs/common';
import axios from 'axios';

interface RecaptchaResponse {
  success: boolean;
  score?: number;
  action?: string;
  challenge_ts?: string;
  hostname?: string;
  'error-codes'?: string[];
}

@Injectable()
export class RecaptchaService {
  private readonly verifyUrl =
    'https://www.google.com/recaptcha/api/siteverify';

  async verify(
    token: string,
    remoteIp?: string | null,
  ): Promise<RecaptchaResponse> {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;

    if (!secretKey) {
      throw new InternalServerErrorException(
        'RECAPTCHA_SECRET_KEY is not configured',
      );
    }

    if (!token) {
      return {
        success: false,
        'error-codes': ['missing-input-response'],
      };
    }

    try {
      const params = new URLSearchParams();

      params.append('secret', secretKey);
      params.append('response', token);

      if (remoteIp) {
        params.append('remoteip', remoteIp);
      }

      const response = await axios.post<RecaptchaResponse>(
        this.verifyUrl,
        params.toString(),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          timeout: 10000,
        },
      );

      return response.data;
    } catch (error) {
      console.error(
        'reCAPTCHA verification failed:',
        error instanceof Error ? error.message : error,
      );

      return {
        success: false,
        'error-codes': ['verification-failed'],
      };
    }
  }
}
