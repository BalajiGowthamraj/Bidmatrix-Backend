import { sendEmail } from "../config/email.js";

/* ======================
   Send Outbid Notification
====================== */
export const sendOutbidEmail = async (toEmail, itemTitle) => {
  const subject = "You have been outbid!";
  const text = `You have been outbid on "${itemTitle}". Visit the platform to place a higher bid.`;
  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 520px; margin: 0 auto; background: #0B0F19; border-radius: 12px; overflow: hidden; border: 1px solid #1F2937;">
      <div style="background: linear-gradient(135deg, #4F46E5, #6366F1); padding: 24px; text-align: center;">
        <h1 style="color: #fff; margin: 0; font-size: 22px;">⚡ You've Been Outbid!</h1>
      </div>
      <div style="padding: 28px; color: #D1D5DB;">
        <p style="font-size: 15px; line-height: 1.6;">Someone placed a higher bid on <strong style="color: #fff;">${itemTitle}</strong>.</p>
        <p style="font-size: 15px; line-height: 1.6;">Visit BidMatrix now to place a higher bid and stay in the game!</p>
      </div>
      <div style="padding: 16px 28px 24px; text-align: center;">
        <span style="color: #6B7280; font-size: 12px;">— BidMatrix Team</span>
      </div>
    </div>
  `;

  await sendEmail(toEmail, subject, text, html);
};

/* ======================
   Send Auction Won Email
====================== */
export const sendAuctionWonEmail = async (
  toEmail,
  winnerName,
  productTitle,
  winningAmount,
) => {
  const formattedAmount = `₹${winningAmount.toLocaleString("en-IN")}`;
  const subject = `🎉 Congratulations! You won the auction for "${productTitle}"!`;
  const text = `Hi ${winnerName},\n\nGreat news! The seller has finalized the auction and accepted your bid.\n\nProduct: ${productTitle}\nWinning Bid: ${formattedAmount}\n\nThe seller will be in touch with you soon to complete the transaction.\n\nThank you for using BidMatrix!\n\n— BidMatrix Team`;
  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 520px; margin: 0 auto; background: #0B0F19; border-radius: 12px; overflow: hidden; border: 1px solid #1F2937;">
      <div style="background: linear-gradient(135deg, #F59E0B, #EAB308); padding: 28px; text-align: center;">
        <h1 style="color: #0B0F19; margin: 0; font-size: 24px;">🎉 You Won!</h1>
      </div>
      <div style="padding: 28px; color: #D1D5DB;">
        <p style="font-size: 16px; line-height: 1.6;">Hi <strong style="color: #fff;">${winnerName}</strong>,</p>
        <p style="font-size: 15px; line-height: 1.6;">Great news! The seller has finalized the auction and accepted your bid.</p>
        <div style="background: #1F2937; border-radius: 8px; padding: 18px; margin: 20px 0;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="color: #9CA3AF; padding: 6px 0; font-size: 14px;">📦 Product</td>
              <td style="color: #fff; padding: 6px 0; font-size: 14px; text-align: right; font-weight: 600;">${productTitle}</td>
            </tr>
            <tr>
              <td style="color: #9CA3AF; padding: 6px 0; font-size: 14px;">💰 Winning Bid</td>
              <td style="color: #F59E0B; padding: 6px 0; font-size: 14px; text-align: right; font-weight: 700;">${formattedAmount}</td>
            </tr>
          </table>
        </div>
        <p style="font-size: 15px; line-height: 1.6;">The seller will be in touch with you soon to complete the transaction.</p>
      </div>
      <div style="padding: 16px 28px 24px; text-align: center; border-top: 1px solid #1F2937;">
        <p style="color: #6B7280; font-size: 12px; margin: 0;">Thank you for using BidMatrix!</p>
        <span style="color: #4B5563; font-size: 11px;">— BidMatrix Team</span>
      </div>
    </div>
  `;

  await sendEmail(toEmail, subject, text, html);
};
