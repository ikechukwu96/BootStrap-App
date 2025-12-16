import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  ngOnInit(): void {
    const checkoutBtn = document.querySelector<HTMLButtonElement>(
      "#booking-modal .btn.btn-primary"
    );
    const emailInput = document.querySelector<HTMLInputElement>("#email1");
    const tourSelect = document.querySelector<HTMLSelectElement>("#select1");
    const modalBody = document.querySelector<HTMLDivElement>(
      "#booking-modal .modal-body"
    );

    if (checkoutBtn && emailInput && tourSelect && modalBody) {
      checkoutBtn.addEventListener("click", () => {
        const email = emailInput.value.trim();
        const tourChoice = tourSelect.value;

        if (!email) {
          // Inline error message if email is empty
          const errorMsg = document.createElement("div");
          errorMsg.className = "alert alert-danger mt-3";
          errorMsg.textContent = "Please enter your email address.";
          modalBody.appendChild(errorMsg);

          // Remove after 3 seconds
          setTimeout(() => errorMsg.remove(), 3000);
          return;
        }

        // Save to localStorage
        localStorage.setItem("userEmail", email);
        localStorage.setItem("tourChoice", tourChoice);

        // Show success message in blue
        const successMsg = document.createElement("div");
        successMsg.className = "alert alert-primary mt-3"; // Blue alert box
        successMsg.textContent = "Tour booked successfully!";
        modalBody.appendChild(successMsg);

        // Remove message after 3 seconds (optional)
        setTimeout(() => successMsg.remove(), 3000);
      });
    }
  }
}
