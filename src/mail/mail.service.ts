import { Injectable, Logger } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  constructor(private readonly mailerService: MailerService) {}

  async sendApplicationConfirmation(
    email: string,
    firstName: string,
    lastName: string,
    applicationId: string,
    loanAmount: number,
  ) {
    const formattedAmount = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(loanAmount);

    const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; background-color: #f9fafb; padding: 30px 15px;">
      <div style="max-width: 600px; margin: 0 auto;">

        <!-- Header -->
        <div style="
          background: #F0FFF4;
          padding: 25px 20px;
          border-radius: 10px 10px 0 0;
          text-align: center;
        ">
          <h1 style="
            margin: 0;
            font-size: 32px;
            font-weight: 700;
            color: #14532d;
            letter-spacing: 0.5px;
          ">
            RiverCash Loans
          </h1>

          <p style="
            margin: 8px 0 0;
            color: #166534;
            font-size: 14px;
          ">
            Your trusted lending partner
          </p>
        </div>

        <!-- Content -->
        <div style="
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-top: none;
          padding: 30px;
          border-radius: 0 0 10px 10px;
        ">

          <h2 style="
            color: #111827;
            margin-top: 0;
            font-size: 24px;
          ">
            Application Received!
          </h2>

          <p style="
            color: #374151;
            font-size: 16px;
            line-height: 1.6;
          ">
            Hi ${firstName},
          </p>

          <p style="
            color: #374151;
            font-size: 16px;
            line-height: 1.6;
          ">
            Thank you for submitting your loan application with RiverCash Loans.
            We have successfully received your application and it is now being
            processed.
          </p>

          <!-- Application Details -->
          <div style="
            background: #f3f4f6;
            border-radius: 8px;
            padding: 20px;
            margin: 25px 0;
          ">

            <h3 style="
              color: #111827;
              margin-top: 0;
              margin-bottom: 15px;
              font-size: 18px;
            ">
              Application Details
            </h3>

            <table style="
              width: 100%;
              border-collapse: collapse;
            ">

              <tr>
                <td style="
                  padding: 9px 0;
                  color: #6b7280;
                  font-size: 14px;
                ">
                  Application ID
                </td>

                <td style="
                  padding: 9px 0;
                  color: #111827;
                  font-size: 14px;
                  font-weight: bold;
                  text-align: right;
                ">
                  ${applicationId}
                </td>
              </tr>

              <tr>
                <td style="
                  padding: 9px 0;
                  color: #6b7280;
                  font-size: 14px;
                ">
                  Applicant Name
                </td>

                <td style="
                  padding: 9px 0;
                  color: #111827;
                  font-size: 14px;
                  text-align: right;
                ">
                  ${firstName} ${lastName}
                </td>
              </tr>

              <tr>
                <td style="
                  padding: 9px 0;
                  color: #6b7280;
                  font-size: 14px;
                ">
                  Loan Amount
                </td>

                <td style="
                  padding: 9px 0;
                  color: #111827;
                  font-size: 14px;
                  font-weight: bold;
                  text-align: right;
                ">
                  ${formattedAmount}
                </td>
              </tr>

              <tr>
                <td style="
                  padding: 9px 0;
                  color: #6b7280;
                  font-size: 14px;
                ">
                  Status
                </td>

                <td style="
                  padding: 9px 0;
                  color: #166534;
                  font-size: 14px;
                  font-weight: bold;
                  text-align: right;
                ">
                  Received
                </td>
              </tr>

            </table>
          </div>

          <!-- Next Step -->
          <div style="
            background: #fef3c7;
            border: 1px solid #f59e0b;
            border-radius: 8px;
            padding: 16px;
            margin: 25px 0;
          ">
            <p style="
              color: #92400e;
              font-size: 14px;
              line-height: 1.5;
              margin: 0;
            ">
              <strong>What's Next?</strong><br>
              Your application has been successfully submitted. A RiverCash Loans verification specialist will be calling you shortly from <a
                href="tel:+18005550199"
                style="
                  color: #1a56db;
                  text-decoration: none;
                "
              >
                (800) 555-0199 
              </a>to verify your details and connect you with a lender. Please keep your phone nearby..
            </p>
          </div>

          <p style="
            color: #374151;
            font-size: 14px;
            line-height: 1.6;
          ">
            Please keep your Application ID
            <strong>${applicationId}</strong>
            for your records and future reference.
          </p>


          <hr style="
            border: none;
            border-top: 1px solid #e5e7eb;
            margin: 25px 0;
          ">

          <!-- Contact -->
          <div style="
            text-align: center;
            padding: 10px 0;
          ">

            <p style="
              color: #374151;
              font-size: 14px;
              margin: 6px 0;
            ">
              <strong>Phone:</strong>
              <a
                href="tel:+18005550199"
                style="
                  color: #1a56db;
                  text-decoration: none;
                "
              >
                (800) 555-0199 
              </a>
            </p>

            <p style="
              color: #374151;
              font-size: 14px;
              margin: 6px 0;
            ">
              <strong>Website:</strong>
              <a
                href="https://rivercash-loans-frontend.vercel.app"
                style="
                  color: #1a56db;
                  text-decoration: none;
                "
              >
                RiverCash Loans
              </a>
            </p>

          </div>

          <!-- Footer -->
          <p style="
            color: #9ca3af;
            font-size: 12px;
            line-height: 1.5;
            text-align: center;
            margin-top: 25px;
          ">
            This is an automated email from RiverCash Loans.
            Please do not reply to this email.
          </p>

          <p style="
            color: #9ca3af;
            font-size: 11px;
            text-align: center;
            margin-bottom: 0;
          ">
            © ${new Date().getFullYear()} RiverCash Loans. All rights reserved.
          </p>

        </div>
      </div>
    </div>
  `;

    await this.mailerService.sendMail({
      to: email,
      subject: 'RiverCash Loans - Application Received',
      html,
    });
  }
}
