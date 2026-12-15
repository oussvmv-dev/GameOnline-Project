import { Form } from '@inertiajs/react';



export default function HomeContact() {


    return (
        <section id="contact" className="max-w-8xl mx-auto mt-15 px-4">
            <h4 className="text-4xl text-center font-bold">Contact-Nous</h4>

            <Form action="/store-contact" method="post" resetOnSuccess options={{ preserveScroll: true }} className="mt-7 bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-4 text-white">
                
                {/* Render prop dyal Inertia Form: kat-3tina l-état dyal l-form (b7al wasSuccessful) */}
                {({ wasSuccessful }) => (
                    <>
                        {/* Ila t-sift l-message b-naja7 (wasSuccessful === true), kay-ban had l-paragraphe */}
                        {wasSuccessful === true && <p className="text-emerald-400 text-sm ">Votre message a été envoyé</p> }

                        <input name="name" placeholder="Name" required className="w-full p-2.5 rounded-lg border border-zinc-800 bg-zinc-900 text-white" />
                        

                        <input name="email" type="email" placeholder="Email" required className="w-full p-2.5 rounded-lg border border-zinc-800 bg-zinc-900 text-white" />

                        <textarea name="message" rows="4" placeholder="Message" required className="w-full p-2.5 rounded-lg border border-zinc-800 bg-zinc-900 text-white" />

                        <button type="submit" className="w-full py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-semibold">Envoyer</button>

                    </>
                )}
            </Form>

        </section>
    );
}