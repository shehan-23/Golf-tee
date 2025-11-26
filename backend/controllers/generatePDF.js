import PDFDocument from "pdfkit";
import QRCode from "qrcode";
import supabase from "../config/supabaseClient.js";
import { sendEmail } from "../services/emailService.js"; // your email service

export const generateAndEmailBookingPDF = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const userId = req.user.id; // from protect middleware


    // Fetch booking
    const { data: booking } = await supabase
      .from("bookings")
      .select("id, user_id, date, time, status")
      .eq("id", bookingId)
      .single();

    if (!booking)
      return res.status(404).json({ error: "Booking not found" });

    if (booking.user_id !== userId)
      return res.status(403).json({ error: "Not your booking" });

    // Fetch user details
    const { data: user } = await supabase
      .from("users")
      .select("email, name")
      .eq("id", booking.user_id)
      .single();

    const userEmail = user?.email || "";
    const userName = user?.name || "User";

    const doc = new PDFDocument();
    const buffers = [];

    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", async () => {
      const pdfBuffer = Buffer.concat(buffers);

      // Send email with PDF attached

      await sendEmail(
        userEmail, // recipient
        "Your Booking Confirmation PDF",
        `Hello ${userName},\n\nPlease find attached your booking confirmation.`,
        [
          {
            filename: `booking_${bookingId}.pdf`,
            content: pdfBuffer,
          },
        ]
      );

      res.json({ message: "Booking PDF generated and emailed successfully" });
    });

    // Generate QR code
    const qrData = await QRCode.toDataURL(`booking:${bookingId}`);

    // PDF content
    doc.fontSize(20).text("Booking Confirmation", { align: "center" });
    doc.moveDown();
    doc.fontSize(14).text(`Booking ID: ${booking.id}`);
    doc.text(`Date: ${booking.date}`);
    doc.text(`Time: ${booking.time}`);
    doc.text(`Status: Confirmed`);

    // Add QR code
    const qrBase64 = qrData.replace(/^data:image\/png;base64,/, "");
    doc.image(Buffer.from(qrBase64, "base64"), {
      fit: [150, 150],
      align: "center",
    });

    doc.end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate or send PDF" });
  }
};
