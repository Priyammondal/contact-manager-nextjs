import React from "react";
import { getSession } from "../_lib/session";
import Link from "next/link";
import { getContacts } from "../api/contact";
import ContactList from "../_components/ContactList";

const ContactPage = async () => {
  const user = await getSession();
  if (!user) {
    return (
      <div>
        Please{" "}
        <Link href="/login" className="text-blue-600 hover:underline">
          Login
        </Link>{" "}
        to view contacts.
      </div>
    );
  }
  const contacts = await getContacts(user?.id);

  if (!contacts || contacts.length === 0) {
    return (
      <div>
        Please{" "}
        <Link href="/contact/new" className="text-blue-600 hover:underline">
          Add a Contact
        </Link>{" "}
        to your contact list.
      </div>
    );
  }

  return (
    <div>
      <div className="flex mb-6 justify-between items-center">
        <h1>Your Contacts</h1>
        <Link
          href="/contact/new"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
        >
          Add Contact
        </Link>
      </div>
      <ContactList contacts={contacts} />
    </div>
  );
};

export default ContactPage;
