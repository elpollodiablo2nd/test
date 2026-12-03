# Thomas Baignères - Olvid - Concurrencer WhatsApp sans collecter une seule donnée

- Host: Léna
- Guest: Thomas Baignères

**Léna** [00:04]: Hello, my name is Léna. Welcome to my podcast. Here, I give the floor to the leaders and entrepreneurs who are building security. In each episode, I highlight a journey and decode how they navigate this industry. Enjoy the listen! Welcome to In Security We Trust. Here, we welcome those who are building security. Today's guest defended a thesis in cryptography at E.P.F.L. in two thousand eight. For seven years, he was a crypto expert at a firm specializing in protocol security proofs. In two thousand nineteen, he founded Olvid with three other co-founders, a messaging app without a directory, without a phone number, where the server sees nothing. And then, in November two thousand twenty-three, a circular from Matignon orders ministers to uninstall WhatsApp, Signal and Telegram and switch to Olvid. The safest in the world, says the government. One hundred thousand users at the time compared to WhatsApp and its billions. A researcher who had to learn to sell. That's what we're going to break down today. Thomas Baignères, welcome.

**Thomas Baignères** [01:04]: Thank you, thank you very much for having me.

**Léna** [01:06]: My pleasure. I'll let you introduce yourself in your own words and perhaps complete my intro.

**Thomas Baignères** [01:10]: You've already said it all. So yes, I am... Originally, I'm a cryptography researcher, so indeed, PhD at E.P.F.L. I then always stayed in the cryptography field, in the consulting firm. So, the consulting firm is a small startup called CryptoExperts, which still exists by the way, is doing very well, and only hires PhDs in cryptography, where they still do custom cryptography, by the way. When certain companies or the State need solutions that don't exist off the shelf, they go to CryptoExperts and CryptoExperts helps them build what's right so they don't get cracked within twenty-four hours. Yes, we'll dig into that. Exactly. And by the way, that's where, back when I was working there, the early days of Olvid were born. But we can talk about that, obviously.

**Léna** [01:53]: Top. So on today's episode agenda, indeed, maybe go back over your life as a cryptographer, the early days of Olvid obviously, how we approach this market in France which was and still is dominated by foreign solutions. We'll come back to the A.N.S.S.I. endorsement of the Olvid solution and generally what you envision for Olvid for the coming years. Does that work for you?

**Thomas Baignères** [02:21]: Perfect.

**Léna** [02:21]: Perfect. Great. Before Olvid existed, you did a PhD in cryptography at E.P.F.L. Overall, what does that consist of and what did you defend your thesis on? In simple terms. I'd need to recall. Simplified for everyone who isn't a cryptographer.

**Thomas Baignères** [02:41]: So, cryptography is very, very vast. Let that sink in. I think people think, OK, it's going to be for securing communications. And in a way, we went back to the origins of what we think cryptography is by creating Olvid. We went back to the basics of what it does. But it can do so many things. I dealt with a very small piece of what is possible to do with cryptography. My goal... So, how am I going to explain this? In cryptography, we're going to keep it simple. There are really, let's say, two big sections of cryptography: secret-key cryptography and public-key cryptography. Even if the terms sound similar, in fact, the mathematics behind them are quite different in public-key cryptography. We're going to have a lot of algebra, things of that nature. In secret-key cryptography, we're more in the black art. I don't know how to say it. There are kind of cooking recipes that are sometimes provable, sometimes not, which are just linked to the history of the different algorithms that have been... proposed, then broken, because cryptography works a lot like that. There are people who create algorithms, who propose them publicly, who say exactly how they should work. And then, there's another category of cryptologists. I say cryptologist, actually, because I was corrected one day. We could come back to that, but it's a vocabulary detail. But you have to be careful with vocabulary in cryptography. Anyway, there are cryptologists who come along. It's true that I say cryptographer, right? Yes, but that's what I've always said too. Except that one day, I got scolded by an adorable gentleman from A.R.C.S.I., from the old guard of code-breaking, who told me, if you were a cryptographer, you would be a machine. The cryptologist is the person. So now, out of respect for this gentleman who taught me something after my PhD, well, anyway, closing parenthesis. So it's a game of ping-pong, in fact, between people who propose solutions and people who try to break them. And me, my goal was in a way to break certain algorithms. Notably A.E.S., on which I worked for years, with quite mixed success, since it still exists today, is doing very well, so that wasn't enough. And since I couldn't break it, I told myself, I'll try to prove its security, let's turn to that instead. And there, on the other hand, there were results that were quite nice, which earned us articles that did very well. I essentially did security proofs, so things that allow quantitative evaluation. Provable. It's yes or no, this algorithm will be breakable. What would it take to succeed in breaking it, to demonstrate that in fact, it would take so much that it's not going to be possible to break it, so it's secure.

**Léna** [05:05]: Okay, because it's not following what you proved in your thesis, there weren't any changes, right, in the A.E.S. mechanism?

**Thomas Baignères** [05:15]: No, because it was already standardized, in fact. So, there was no question of making changes. There were two small things that I would have liked to exist in it, but it was already too late. But in the world of academic research, we're somehow always twenty years ahead, so we ask ourselves what's the next step. And each researcher adds their two cents, and that's what gives magnificent results in the end.

**Léna** [05:36]: Yes, okay, interesting. Once you had your PhD under your belt, you started at CryptoExperts that you mentioned.

**Thomas Baignères** [05:45]: I had a brief stint in Belgium, in between, where I worked for a company called Smals, which basically does all the IT for the Belgian state, to put it simply. Lovely people, where I spent a year and a half, something like that. Somewhere along the line, I was the crypto guy on the research team. I basically acted as a bridge between lawyers who, they won't hold it against me, don't understand much about cryptography, and developers who had a lot of trouble communicating with the former. And I bridged the two. I made sure that cryptography was implemented according to the rules of the art, in the State's products. And I acted as the intermediary between the two so they could communicate. Another form of cryptography.

**Léna** [06:24]: So that for a year and a half?

**Thomas Baignères** [06:25]: For a year and a half. And at that time, I was contacted by someone named Pascal Pallier, who is a cryptologist, who is very famous in our field, who is as famous as he is nice. An absolutely, absolutely wonderful guy. Now he's a friend, actually. And he offered me to join the startup CryptoExperts that he had just created. And to be totally transparent, I signed the contract, I didn't look at the salary. Just to say how much I wanted to work with the people who made up the company.

**Léna** [06:51]: Often, we join people before joining companies. Okay, so overall, how does cryptography consulting materialize? What is it?

**Thomas Baignères** [07:01]: What example can I give you? I can give you concrete examples. I think it's old enough that I won't get into trouble. A concrete example from back then: a company comes to us and says, look, we have large databases of credit card numbers. And we can't leave them in plain text. Today, they are in plain text. That's no longer possible because there are standards and things that require us to encrypt them. Except that our databases expect to receive a credit card number, not just any character string, something that looks like a credit card number. And we need to encrypt a credit card number so that the encrypted result looks like a credit card number. But, they tell us, we made an algorithm, we made something.

**Léna** [07:40]: Is that a bank coming to see what kind of institution?

**Thomas Baignères** [07:45]: It could be a bank. That's exactly it. In that specific case, but there have been so many. Yes, plenty of use cases. Because cryptography is everywhere, actually. But in this case, it might not be a bank. And actually, they gave us an Excel file, which starts off badly, demonstrating their encryption system. So they told us, could you study this thing and tell us if it's secure? So we broke it in 24 hours because that's not something you improvise, it's normal, it's part of the job. I'm not mocking them at all. No, of course, it's a profession. It's just a profession. There were 2 or 3 errors that are known errors. Anyway, so the work was to say, well, we broke it, we're not going to charge you for that because it was actually quite nice to do because the thing was good. Actually, there were things that were good ideas. But not enough. And so the work was to create a state-of-the-art algorithm that meets their needs. Also drawing inspiration from public research, because we weren't inventing everything either, I feel.

**Léna** [08:36]: Yes, that's quite concrete. Okay, so you spent seven years there?

**Thomas Baignères** [08:41]: Yes, that's right.

**Léna** [08:42]: And is that where you met one of your future co-founders?

**Thomas Baignères** [08:45]: So, the future co-founder, Mathieu Fignès, no, I actually met him at E.P.F.L. at the beginning of our story. And I should have said that right away, because we did almost our entire... Not our entire career together, because he did a PhD, he's a normalien who did a PhD at I.N.R.I.A., who was doing his post-doc at E.P.F.L. For the record, when he joined E.P.F.L., Serge Vaudenay's research lab, who is still by the way the professor in charge of the crypto lab at E.P.F.L., they put him in my office. So we were two in the office. And he had finished his doctoral thesis. And then he's interested in absolutely everything. That hasn't changed by the way. And then he looks at me and says, do you want to explain to me what you've been working on for three years? Well yes, very well. So I go to the whiteboard, I start explaining to him. He understands absolutely everything in two days. And then I tell myself I was going to meet a prodigy that I'll never want to let go of. That's it, because the guy is absolutely prodigious. And we wrote all the papers we could write afterwards, that I could write afterwards. I have them here. Almost all with him. And actually, we never really parted ways. There was just the time in Belgium, he was in France, he was a professor at I.N.S.T.A., and we found each other at CryptoExperts, because it was... As I said, I didn't want to let him go.

**Léna** [09:53]: That's right. And so, at CryptoExperts, how long did you stay? About seven years.

**Thomas Baignères** [10:00]: And that's where the idea for Olvid was born. A second example of things we could do, we also did studies, so it wasn't necessarily just code or design. There were also questions like, well, Signal, WhatsApp, are they good? Where do we stand? Because beyond the marketing brochure, can we have an opinion? And so we gave our opinion and we said at the time, how to say, that the security claims and what was going around... What people thought was true or wasn't, etc., was quite far, let's say, from the technical reality of the solutions. And since we were extremely ambitious, we said to ourselves, well, in a few breakfasts, we should be able to do something better, at least on paper. But it took a lot of breakfasts, really a lot, because it took about two years to manage to do something that, in the end, seemed to us... Well, was, is, since it became Olvid, much more secure than that solution, we can come back to why later, but also usable, because that's where the difficulty lies, because making something super secure isn't that complicated, but usable by the greatest number, that's hell. It's really complicated, and besides, even for Olvid, the first version, we can't exactly say it was usable by everyone, even if we had that ambition at the time, we did much better afterwards.

**Léna** [11:13]: So there, just, we're in two thousand, if you say you took about two years, so we're in two thousand seventeen, since Olvid officially came out in two thousand nineteen, officially, from what I read. Are you still just the two of you, with Mathieu, or in the meantime, have people joined you?

**Thomas Baignères** [11:29]: So, people joined us in two thousand nineteen. There you go, Cédric Sylvestre joined us, and Jacques-André Bondy joined us too. Basically, you can't, in my opinion, build a company with two profiles that are still very, very similar. Two crypto PhDs who don't know much about business development, although Mathieu certainly still has things I don't know about, he's so good. But anyway, there are marketing issues, go-to-market, business plans. There are so many things you can obviously learn to do. But it's much better to surround yourself with people for whom it's their job, who do it well and who avoid pitfalls. So we surrounded ourselves with the best possible people. And we were four in two thousand nineteen.

**Léna** [12:12]: And did you know each other before or did you put out a call to... So, we knew each other.

**Thomas Baignères** [12:16]: We knew each other before. I think that, regardless of the field in which you launch your startup, partnering with people you can work with. They don't necessarily have to be friends at first. They will inevitably become friends if you manage to get along. Today, we are absolutely friends. But I think it's very important to surround yourself with people who are stronger than you and in whom you have immense trust. Both are fundamental because it's not easy. Honestly, it's not simple. There are inevitably moments of stress. Whether when things are going badly and even when things are going well, because you don't want to miss the boat when things are going well. And those moments of stress, if you're not with people who are, let's say, wired to perfection, who manage to stay calm in complicated moments, with whom you have trust, where you tell yourself, these are things that need to be done, I know who will do them. Really well. Better than if I did them myself. It's extremely important.

**Léna** [13:07]: Yes, of course. And so, overall, Jacques-André, he's rather... So today, does he still have that marketing hat that was his background? And same for... Cédric, who is rather on the business side. Is that still the case today?

**Thomas Baignères** [13:24]: It's still the case today. It hasn't changed. Even though there are so many things that are decided by the four of us, all the really crucial things are very, very often done by the four of us. But then, in the day-to-day running, each one their own...

**Léna** [13:39]: Yes, of course. And yet, you're the one wearing the C.E.O. hat today. How did that happen? Because it's true that it's not... How, in any case, that it's the tech profiles who take on the C.E.O. role, because with everything that represents today, so appearances at trade shows, in the media and so on.

**Thomas Baignères** [14:00]: Well, I don't dislike it. I think that's where it starts. Sometimes I wonder if it was really the right choice. Because it can sometimes be burdensome, and it has been at times. So we can come back to that. But in moments like... Mrs. Borne's directive, where there was a chain of events in the press, where suddenly we went from a completely confidential figure to almost a public person.

**Léna** [14:28]: You're under the...

**Thomas Baignères** [14:30]: Exactly, we stay calm.

**Léna** [14:31]: No, but Olvid, in any case, goes...

**Thomas Baignères** [14:34]: And we can take... Social media means that sometimes we can get hit hard, personally. And we can be, I think, who we want when we're not ready. And at the time, I wasn't. It can be hard to live with. So for me, it's not a period I particularly enjoyed, even though it's probably the one with one of the most important inflection points for the company's upward trajectory. So it's paradoxical. Yes, of course. But that's the kind of thing I've learned to handle since then.

**Léna** [15:01]: Interesting. It's interesting when we take on roles, sometimes despite ourselves, but which can bring a lot in personal development.

**Thomas Baignères** [15:13]: I was lucky with that. And I think we don't have enough companies in France where tech people are at the head of the company. It's a necessary condition, but in France, we very often tend to say that it must definitely not be a tech person because they won't be able to understand marketing, because they won't understand business development. It's completely false. You just have to do what I said earlier, which is to trust people who will come and explain to you that no, we can't just make everything open source and free because otherwise at some point there will be a revenue problem, or else you have to find the economic model that goes around it, but anyway, there is a certain reality that we effectively don't want to hear but that we have to be able to listen to. Yes, of course,

**Léna** [15:50]: and also tech people don't live in caves either and have awareness of the business stakes that can surround a company. And it's true that this dual role is ultimately super interesting.

**Thomas Baignères** [16:05]: And then, it has an advantage, which is that when we speak, most of the time, in any case, as much as possible, we know what we're talking about.

**Léna** [16:11]: Of course.

**Thomas Baignères** [16:12]: And we know that at least we won't be called out on fundamental elements. And on the whole part, the articulation between marketing and tech, I think it's fundamental that when we say something, it should be supported by a technology that is in absolute coherence with the marketing message. Always. It's a question of transparency and honesty. And in what we do in particular, I think it's crucial. We make a consumer messaging app, in a way. The security claims must be clear. We must explain them in the simplest possible way, without being simplistic, without being a liar. For that, it's good to really understand the foundations to be able to answer all the questions they can ask me about it, for example. I hope.

**Léna** [16:57]: I think that should be fine. But yes, and that, you've adapted your speech a lot over the years, because depending on who you have in front of you, if you have another cryptologist, for example, in front of you, versus someone like mainstream media, if I may say so, you're able to go to a hyper precise level of detail.

**Thomas Baignères** [17:17]: I don't know if I'm capable of it, but in any case, yes. I'm more capable of it now than in 2019, when I was doing my pitches. Sometimes I was doing public pitches back then, because we were in accelerators. We were at Agoranoff and they had us do pitches. We went to Banque Postale, which had us do I don't know how many dozens of pitches. And the pitches back then always ended a bit the same way, where people would come see me saying 'It was great, thank you, I learned a lot.' So I didn't get everything. But you seem super strong. Well, that's not enough, we'll have to do better than that. So we did work on it.

**Léna** [17:46]: You worked on the speech.

**Thomas Baignères** [17:48]: Indeed, the speech. But actually, it's different today depending on who is addressing. And if it's a cryptologist, I send Mathieu. That's it. For the overly technical stuff, now I handle it as the C.T.O.

**Léna** [17:59]: Okay. Olvid, is it an anagram of video?

**Thomas Baignères** [18:03]: No, it's the same root as Ol Vidal in Spanish. So it's the right to be forgotten. The idea is that when something is published on the Internet, and me, I always think, when I say that, of social media, where our children post photos, messages, all sorts of things, who make the same mistakes somewhere that I could have made at the time, except that I had incredible luck, which is that none of that existed. Which means that all the mistakes I could have made, apart from me, I think everyone has forgotten them. And that's good, that's very good. The right to be forgotten is fundamental to have the right to exist, to express oneself at a time in life, especially that time when we need to find our footing. And finding your footing necessarily means making mistakes. And I shudder at the idea that these mistakes they make today will come back to haunt them in 10 years when they're looking for a job because the Internet has a monumental memory. And this right to be forgotten only exists in one way, which is that the only way to guarantee it on the Internet is to not give data. That's the only way. Because asking companies like Meta, could you delete my account? I'm not saying they don't do the work conscientiously, but really, at what point do we have absolute, scientific, technical certainty that things have been done, that there isn't a... A backup, a save somewhere, that could resurface, or people who copied the photo, regardless of Meta's good or bad will. I take Meta as an example because it's better known than all, but it's a bit...

**Léna** [19:30]: Yes, how complicated it is also to communicate with those platforms, also as a citizen, and to go through the whole process, to ask them to forget certain information, certain data. It's very discouraging. Okay, so indeed, I had in mind that it was rather the anagram of video, but I also wondered, since there isn't necessarily video, at least in the first versions, what it corresponded to. So okay, it starts in 2019, so between 2017 and 2019, globally, it was a bit the beginnings of development. How did you get to a first version?

**Thomas Baignères** [20:11]: Well, it took... Before 2017, it was essentially R and D. It was time spent at the whiteboard, security proofs. Work that really closely resembles what we were doing at the time. We were crypto researchers. When I say at the time, we were researchers, that was during our doctoral theses, where really... We spent our days doing research. The work time we devoted to what would become Olvid looked like that. Then there were two years, from the moment we had a kind of demonstrator that was coded in Python, absolutely any which way, in command line, we said 'Okay, we have something here, we leave CryptoExperts and we spend two years coding the first iOS clients, so for Apple, Android.' And that, we started from scratch. We start from zero lines of code and we redo the entire tech stack, so network, encryption, even the interfaces. I learned to code interfaces. We did absolutely everything with Mathieu. He did the entire Android part. Plus the server part. I took care of the iOS part. So, that makes, at the time, when we released the first versions, I don't remember anymore, on the order of 150,000 lines of code, something like that. Each of the versions.

**Léna** [21:23]: And the starting observation is that, overall, end-to-end encryption with the existing players on the market, so WhatsApp, Signal, didn't hold up?

**Thomas Baignères** [21:33]: So, security is actually two things. In the marketing message, surprisingly, everyone talks about end-to-end encryption. And it's actually paradoxical because when we talk about encryption, we're already talking about something technical. In reality, if we step back a bit and if we weren't talking about encryption—if it hadn't been democratized by the marketing of WhatsApp or Signal—we wouldn't be talking about encryption, which is really something very technical in cryptography. We might be talking about private conversation. Actually, the idea people have, I think, of a private conversation is this: we go into a room that maybe looks like this one, we might remove the microphones, and we talk. And no one can listen. So, we know who we're talking to. And we know that no one else is listening. Those are the two things I just said. We know who we're talking to—that's the authenticity of the person we're speaking with. And we know there's no microphone—bad example in this case—but no one else can listen. So, those are two aspects: authenticity and confidentiality. Those are the two things that make up security. Confidentiality is encryption. And everyone talks about that. WhatsApp talks about it, Signal talks about it, everyone talks about it. And that's end-to-end. We can come back to what that means later. Roughly speaking, there's no server somewhere playing a role in the cryptography. However, authentication—knowing who we're talking to—on Signal, on WhatsApp, on many messaging apps that do end-to-end encryption, authentication is not end-to-end at all. What does that mean concretely? When we get in touch with someone on WhatsApp or Signal, we go in via a phone number. Our application contacts a centralized directory of the solution, which gives us the keys—the recipient's public keys. And this recipient's public key, we hope it's really the recipient's public key and not another public key whose private key is known by a third party. And actually, there are all sorts of attacks based on this simple idea that ultimately, there's an intermediary—this directory I was talking about—that itself depends on other intermediaries, on the S.M.S. network. In short, there are all sorts of intermediaries that mean authentication is not end-to-end. And suddenly, we find ourselves in a model where, actually, we're not too sure who we're talking to. Technologically, we don't know, except by trusting the third party, the directory. So, we're not too sure who we're talking to. On the other hand, we know it's super encrypted to that person. That makes no sense. Actually, authentication is an absolute prerequisite to confidentiality. What we did is say: the idea must be to protect against the network in its entirety, including our own server infrastructure or any server infrastructure. And we must be able to tell people: if you use this solution and you follow the process in the app, you know, scientifically, we can prove to you that when you have a message that comes from Alice, you have the cryptographic guarantee that it's Alice who sent it to you and that no one other than her and you can read it. It's as simple as that.

**Léna** [24:22]: If we really paint the picture so all the listeners can understand, let's imagine we have a safe with information inside. Tell me if I've got it right, because I use a lot of analogies. We have a safe with our information inside—our message. There, we're sure that what's in the safe is secure since it's double-locked. There are keys all over the place and codes. However, the delivery person who's going to take this safe to my recipient—we're not sure he'll deliver it to the right recipient, actually.

**Thomas Baignères** [24:53]: That wouldn't be a problem, because with the safe, actually, the question is who has the code? Who is able to open it? If it's the recipient, there's no problem. Actually, the problem is before that. That is to say, in all the demonstrations, they start exactly like the ones you just gave. We say, we have a safe, but the question is where did it come from?

**Léna** [25:07]: Who? Did you give me this safe? I, I...

**Thomas Baignères** [25:09]: And actually, what you need is the safe.

**Léna** [25:10]: Buy a safe.

**Thomas Baignères** [25:11]: You bought it. If you bought it—that is to say, you who knows the code—your recipient won't be able to open it. In reality, that's the way it works. It's your recipient who buys a safe, and what he wants is to give it to you so that you can put inside the information you want to send him.

**Léna** [25:23]: Okay.

**Thomas Baignères** [25:24]: So, your recipient is going to have the safe delivered. And there, there's your delivery person who says, here, here's the safe, I promise you it's the right one, that it's really the one that was sent to you. That's exactly where the problem lies. Because if he gives a safe whose code he has, you put your information inside, you close it, and you have no way of knowing who is able to open it. That's exactly the problem. What we do is give people the ability to make sure that the safes they have really come from the person they have in mind.

**Léna** [25:52]: Okay, that's clear. And so, the approach at Olvid, overall, is to have a solution without a directory.

**Thomas Baignères** [26:00]: That's exactly it. Because as soon as there's a directory, actually, what is it for? It's precisely there to distribute the safes. And then, there's a virtuous circle: removing the directory means we no longer need to ask for personal data. Why do solutions like Signal and WhatsApp ask for them? It's because when we want to get in touch with someone, at some point we have to say who with. So, we need a pre-existing identifier. To be able to say to the directory, actually, I'd like the safe for that phone number. There, in a standard process where everything goes well, Signal or WhatsApp will do their job and will give the right safe. But for that, you have to be able to say: you, when you want to contact me on one of these solutions, I'd like Thomas's safe, which corresponds to that oh-six number.

**Léna** [26:41]: Okay. Okay.

**Thomas Baignères** [26:42]: So, there's no that.

**Léna** [26:43]: There's no that. And overall, that was the structuring point at the beginning. That's your approach and you built everything around that. Okay. Is there no other messaging app in the world that works on this principle, or just not the big ones?

**Thomas Baignères** [27:02]: Well, not the big ones. There's bound to be one somewhere, because messaging apps—from the beginning of the era until today—we've seen some arrive, others disappear. There are always some, and I don't even claim to know them all, because there are really a huge number of them. Sometimes, they're used in a hyper-marginal way, because it's complicated. I couldn't allow myself to say that none exist. There's a relatively recent messaging app called SimpleX Chat. Nothing to do with the social network of our friend Alan. Anyway. Which has a similar functioning, but which doesn't force—if I read their protocol correctly—doesn't force real authentication of the famous boxes or the famous safes you were talking about earlier. That is to say, we do have a safe that didn't go through a third party, at least not through a centralized directory. But we don't have a cryptographic guarantee that it really comes from the right person. But they are nevertheless on a similar model. They give the possibility to do what we do, but they don't force it. We did what was needed so that, roughly speaking, when we've reached the end of the process—or processes, because we have several to get in touch on Olvid—we have a systematic guarantee of authenticity and confidentiality, a mathematical guarantee, cryptographic. That, to my knowledge, let's say at another level, there isn't another one.

**Léna** [28:24]: Okay. And that's clear. When you started, overall between 2017 and 2019, you started without raising funds. How did you finance the very beginning of the project?

**Thomas Baignères** [28:40]: I think I had sold my car. Actually, I don't think so. What I did, well, there is an ecosystem in France that allows you to start startups, to start them in France. I think there really is everything you need. So first of all, we were incredibly lucky to be incubated at Agora 9, which is an incubator in Paris that has incubated a huge number of very deep tech startups to help them basically go from a stage where you're a researcher, you have an amazing technology, you tell yourself it's bound to interest someone, which is very naive, but which is quite natural actually as an approach, to a commercial company that has a product that interests people. And they do absolutely exceptional work. But few startups manage to get into that because you first need to have real deep tech technology. Most of the time, it's universities that have, through a professor, developed a technology over years. And suddenly, it can turn into a product. They have an idea. And we come from a private company. So, it's rarer, actually, to get into that kind of environment. But our background and a certain number of good stories we could tell meant that we were able to get in.

**Léna** [29:53]: What do they provide to people who come in with this technology?

**Thomas Baignères** [29:57]: It's important because working from home doesn't work. You have to see each other, you have to arrive in the morning at eight a.m., leave on time and be able to talk to each other to be as efficient as possible. And advice. People who mentor you, who help you ask the right questions, tell you about everything you don't know, that you don't know. It sounds silly to say, but there is a considerable list of things that are very important to ask yourself right from the start. Making a shareholders' agreement that holds up.

**Léna** [30:27]: All the legal, tax, and accounting questions.

**Thomas Baignères** [30:31]: At least so that all the boxes are checked so that we don't find ourselves in a catastrophic situation five or six years later. We really start by putting things in the right direction right away with people for whom it's their job and who are also very nice. They also come talk to you over coffee when things aren't going well.

**Léna** [30:46]: Is it also an incubator that allows you to connect with people in your ecosystem, or are they really focused on creating founders, regardless of the industry?

**Thomas Baignères** [30:56]: Regardless of the industry. They are very deep tech. We were lucky. It's lucky, but we were already old. We had experience. We already knew the people. The cryptography world is a world we already knew very well. And then afterwards, the cybersecurity world, we got to know it by doing trade shows, by making the product known.

**Léna** [31:19]: Okay. So, if we now go a bit deeper into what Olvid does technically, you've explained well the difference between the two big building blocks, encryption and authentication, which are both equally important and necessary. What was the market like in twenty nineteen to twenty twenty, specifically for messaging, when you launched?

**Thomas Baignères** [31:48]: Oh wow, we made everyone laugh a lot. We really made everyone laugh a lot. We have an experience like that. I think it was the first trade show we did with Cédric. So, I had bought myself my little suit, my little shoes, you know. And then, we go to the International Cybersecurity Forum in Lille. The F.I.C. The famous F.I.C. And there, I don't remember what year it was anymore. I think it was twenty nineteen. And we don't have a booth. We just go there to make ourselves known. He teaches me that yes, we can just go up to people and tell them, hey, hello, we're almost forty and we're going to launch a big messaging app to compete with WhatsApp. You should have seen the faces of the people we talked to. If they weren't dying of laughter, they were at least amused. We don't know how to say things. They're really laughing at us. And in a way, they were right. It made no sense.

**Léna** [32:38]: The bet, actually, is not... Well, it's ambitious, but it's not completely out of the blue either.

**Thomas Baignères** [32:45]: The thing is, we come in saying, and what's going to make the difference is security. And at that time, and it's much less true today, but at that time, they told us, nobody cares. Nobody cares. Because, even if what you're saying is true, because at the time, besides, they had no guarantee whatsoever that we weren't just charlatans, that we weren't making things up. I mean, it was complicated. Even if it were true, getting it understood, but you're in it for years. So they were right about that, it takes a long time. But it matters, because when security really brings something beautiful, when I do the pitch to the general public, I talk less about encryption, I talk more about no personal data. That is to say that for the first time, you have a private messaging app, if you don't like it, you uninstall it, no need to contact us to delete your account, nothing remains. You have absolute freedom. When you talk about freedom, suddenly it works better too. Because it's true. In fact, what we did is that. It's giving freedom back to the user and respecting them. All these things mean that, somewhere along the line, a marketing narrative was created a bit later, but which meant that we were heard at different levels, both by technical experts who said to themselves, but there's really something here, actually, they're right, they've created something. And then even at a more mainstream level, people who said to themselves, but that's exactly what I need, it's free, really free, there's no personal data that... For once, we are not the product. And suddenly, I can't be contacted by just anyone, something that happens all the time on other messaging apps. I can install this on my kids' phones, who got a phone way too early, but we all know, all parents, I have three kids, it's super hard to fight against this kind of social pressure that makes us know we gave them a phone too early, but too many of us gave in. I'm the first one. At least, we can put in their hands an app that protects them. All these things mean that gradually, we're building a product that really serves the end user and that we can explain as simply as possible.

**Léna** [34:35]: We'll come back to your free model, your freemium model and the models more dedicated to businesses in a bit. But just if we finish on Olvid's tech, overall, the data still goes through servers, but the servers don't keep anything.

**Thomas Baignères** [34:53]: Well, they don't keep anything, but I can say that, but you might not believe me.

**Léna** [34:57]: Yes, how do you prove it?

**Thomas Baignères** [34:59]: How to prove it? And in a way, from the moment we outsource the servers to a data center we don't control, I take their word for it when they tell me that the data is deleted. So actually, again, to be consistent with what I was saying earlier, so yes, the code that we created on the server, which is open source by the way, but we could come back to that too, the interest of open source for a server, but yes, we did what was necessary for it to be deleted, if only because it costs us less not to keep data that serves no purpose, so it's also natural, but that's not it. What protects the user. What protects the user is cryptography. And cryptography, it runs, if I may say so, where? In their device and the recipient's device. That is to say that in the security model, as we call it in cryptographer jargon, we consider, at the moment we are talking to each other, that our server is hacked. That is to say that we consider it an adversary. We don't trust it, like not at all.

**Léna** [35:51]: Yes, that's the basic assumption.

**Thomas Baignères** [35:52]: That's the basic assumption. In fact, it's exactly, when you connect to a website, so we forget for a second, when you connect to a website to make a purchase, in reality, between your computer or your phone... Exactly, we stay calm.

**Léna** [36:01]: No, but Olvid, in any case, holds up...

**Thomas Baignères** [36:02]: And the server in question, there are all sorts of things. And you can get hit with... There's a network with routers that are basically mini-computers. Social media means that sometimes you can take a real hit personally. We absolutely don't ask what nationality they are, where they're located, and so on. And you can be, I think, who you want when you're not ready. Just because, in fact, the path that the different packets can take to reach the site can vary from one second to the next. And back then, I wasn't. That can be hard to live with. So, for me, it's not a period I particularly enjoyed, even though it's probably the one with one of the most important inflection points for the company's upward trajectory. Anyway, we don't ask ourselves that question. Why? Because we have cryptographic protocols like T.L.S. So, it's paradoxical. Which allow us to make sure we know who we're talking to. Yes, of course. But that's the kind of thing I've learned to handle since then. And we did exactly the same thing, but between two people.

**Léna** [36:31]: Interesting.

**Thomas Baignères** [36:32]: So, it's not one person and a server, it's one person and another.

**Léna** [36:33]: It's interesting when we take on roles, sometimes despite ourselves, but which can bring a lot to personal development.

**Thomas Baignères** [36:34]: We did exactly that. So, in fact, it's not a new idea, in a way. The protocols are, because protocols between clients and servers already existed, but between two people, that was a whole different ball game. That, I was lucky. And I think we don't have enough companies in France where tech people are at the head of the company. But it's the same idea, actually.

**Léna** [36:49]: Exactly, since you're handing me that opening, the point of an open source server in the context of Olvid, and even more broadly for you, what is it?

**Thomas Baignères** [36:49]: It's a necessary condition, but in France, we very often tend to say that it must definitely not be a tech person because they won't be able to understand marketing, because they won't understand business development.

**Léna** [36:58]: If we stay a bit on the technical side.

**Thomas Baignères** [36:59]: If I were... It's completely false. Honestly, if I only had three seconds to answer, I think it's rubbish. You just have to do what I said earlier, which is to trust people who will come and explain to you that no, you can't just make everything open source and have everything be free, because otherwise, at some point, there's going to be a revenue problem, or else you have to find the business model that goes with it.

**Léna** [37:05]: You have more seconds.

**Thomas Baignères** [37:07]: Yes, I'll take more. But if I only had three, I'd say they're rubbish. It has no interest whatsoever. Well, it has one because it's always interesting to release code as open source. But anyway, there's a certain reality that we don't really want to hear, but that we have to be able to listen to. But we're not talking about security. We can say, let's imagine someone else wants to say, OK, how did they manage to do this or that because they themselves want...

**Léna** [37:19]: Yes, of course. And besides, tech people don't live in caves either and are also aware of the business stakes that can surround a company.

**Thomas Baignères** [37:21]: We want to share code. When we're proud of it and it worked, that it was able to scale, it's always interesting to say, look how we did it so that the next person, actually, doesn't mess up, they have possibilities to do something on their own.

**Léna** [37:30]: And it's true that this dual role, it's ultimately super interesting.

**Thomas Baignères** [37:35]: And then, it has an advantage, which is that when we speak, most of the time, in any case, as much as possible, we know what we're talking about. For those reasons, I think it's interesting. Afterwards, in terms of security, what guarantees to you that the code we released as open source is really the one that's running?

**Léna** [37:41]: Of course.

**Thomas Baignères** [37:42]: And we know that at least we can't be called out on fundamental elements. Nothing. There you go. And I can't prove it. And on the whole part, the articulation between marketing and tech, I think it's fundamental that when we say something, If I could, I would do it. There's no problem. Because we have no... It's in our interest, actually, since that's our trademark, to say, look, we can prove that things are true, etc. that it be supported by a technology that is in absolute coherence with the marketing message. What proves that on a server, the code that was published is really the one running? So, we have, for example, this discussion, I see, extremely recent about... Always. It's a question of transparency and honesty. It will be recent at the time we release the podcast, but on Twitter, where apparently, our friend Elon, whom we're going to cite at least twice, promised he would publish the source code of the way the tweets, when he's going to call them that, are selected. And in what we do in particular, I think it's crucial. We're making a consumer messaging app, in a way. The security claims must be clear. We have to explain them in the simplest possible way, without being simplistic, without being a liar. What says that's what's running? For that, it's good to really understand the fundamentals to be able to answer all the questions they can ask me about it, for example.

**Léna** [38:21]: Yes, of course.

**Thomas Baignères** [38:21]: And I don't think he solved the problem. He solved a lot of problems. He created a lot of others too. But anyway, we still have that problem. I hope.

**Léna** [38:27]: I think it should be fine.

**Thomas Baignères** [38:29]: And that's the reason why we released it so late.

**Léna** [38:29]: But yes, and that, you've adapted your speech a lot over the years, because depending on who you have in front of you, if you have another cryptographer, for example, in front of you, versus someone like the mainstream media, if I may say so,

**Thomas Baignères** [38:31]: Our server code has only been open source for a very short time. That's one of the reasons. It's that we said, we were convinced we would manage to make everyone understand. That we don't care about that code, actually. For security, we don't care. That's not the point. Well, we didn't do a great job.

**Léna** [38:44]: you're able to go into a very precise level of detail.

**Thomas Baignères** [38:46]: Also because I think we have a lot of detractors who are in very bad faith, to be honest, who assassinate us on social media regularly. I don't know if I'm capable of it, but anyway, yes. I'm more capable of it now than in twenty nineteen, when I was doing my pitches. You just have to look every time we make a post, of any kind, to say anything. Sometimes, I was doing public pitches back then, because we were in accelerators. There's always someone to say, so, your servers that are at A.W.S., and I know he's going to ask me the question, how does that work? We were at Agoranoff and they had us do pitches. Banque Postale who had us do I don't know how many dozens of pitches. And the pitches back then ended a bit always the same way, where people would come see me saying it was great, thanks, I learned a lot of things. It's great. They don't read anything. They have something in mind and they come back to it. So I didn't quite get it. They hammer the point. But you seem super strong.

**Léna** [39:10]: Detractors, are they individuals or do you think there are companies behind them?

**Thomas Baignères** [39:12]: Well, that's not enough, we're going to have to do better than that. So we did indeed work on it.

**Léna** [39:16]: You worked on the messaging.

**Thomas Baignères** [39:17]: I don't think about it much. Indeed, the discourse. I just notice every time, I find it a bit sad. But actually, it's different today depending on who's speaking to us. I tell myself, but what's the point for you? There's still one thing, it's another piece of advice I give. And if it's a cryptographer, I send Mathieu. That's it. After that, I don't know if he's good to follow, but it's at least the one we follow. The overly technical stuff now. I'm the CTO. We don't care. I think the best way to succeed is not to go destroy your opponent, it's to make a product that works, that people are happy to use.

**Léna** [39:29]: Okay. Is Olvid an anagram of video?

**Thomas Baignères** [39:33]: No, it's the same root as Olvidal in Spanish. So it's the right to be forgotten. And it's already complicated enough as it is to be constantly obsessed by what others are doing. The idea is that when something is published on the Internet, and I always think, when I say that, of social networks, where our children post photos, messages, all sorts of things,

**Léna** [39:43]: That takes too much energy. And actually, you're going to be focused on one or two detractors when you have users who are fundamentally very happy with your solution.

**Thomas Baignères** [39:50]: who make the same mistakes somewhere that I might have made back then, except that I had incredible luck: none of this existed.

**Léna** [39:56]: And it's them you need to focus on, not the detractors, who surely have never seen it and never used it.

**Thomas Baignères** [39:57]: Which means that all the mistakes I might have made, apart from me, I think everyone has forgotten them.

**Léna** [40:01]: So, yes.

**Thomas Baignères** [40:02]: And that's good, it's very good.

**Léna** [40:03]: Yes, now that we're bringing up AWS.

**Thomas Baignères** [40:04]: The right to be forgotten is fundamental to have the right to exist, to express oneself at a time in life, especially that time, when you need to find your footing.

**Léna** [40:06]: I shot myself in the foot. No, but I did my homework because I know that recently, you're in the process of migrating to a sovereign cloud.

**Thomas Baignères** [40:13]: And finding your footing necessarily means making mistakes.

**Léna** [40:14]: Yes, it's Clever Cloud in particular. Clever Cloud in particular.

**Thomas Baignères** [40:16]: And I shudder at the idea that these mistakes they're making today will come back to haunt them in ten years when they're looking for a job, because the Internet has a monumental memory.

**Léna** [40:18]: But historically, so, when... In 2023, indeed, Élysée Borne issues a directive ordering ministers and basically all of Matignon to switch to Olvid.

**Thomas Baignères** [40:26]: And this right to be forgotten only exists in one way: the only way to guarantee it on the Internet is not to give away any data.

**Léna** [40:30]: Obviously, some people dig and realize that you're hosted at AWS and there's also a shareholder who is Luxembourgish, which isn't necessarily incompatible.

**Thomas Baignères** [40:34]: That's the only way. Because asking companies like Meta, could you delete my account? He's French, he lives in Switzerland, he has a company in Luxembourg. I'm not saying they don't do the work conscientiously, but really, at what point do we have absolute, scientific, technical certainty that things have been done, that there isn't a...

**Léna** [40:41]: Yes, well, there you go.

**Thomas Baignères** [40:42]: Sorry, Switzerland is a wonderful country, I'm half Swiss. I recommend it to anyone who thinks it's far away. It's Europe anyway.

**Léna** [40:49]: So in itself, it doesn't shock me when you build a product in France that relies on neighboring countries, obviously, and even on European Union countries.

**Thomas Baignères** [40:50]: A backup, a backup somewhere, that could resurface, or people who copied the photo, regardless of Meta's goodwill or ill will. I take Meta as an example because it's better known than all the others, but it's a case that will help.

**Léna** [41:00]: Yes, how complicated it is to communicate with those platforms, also as a citizen, and to go through the whole process, to ask them to forget certain information, certain data. But yes, you generally get a bit massacred on this topic. How did you react at the time? Did it influence the fact that today you're at Clever Cloud? It's very off-putting.

**Thomas Baignères** [41:15]: Well, it didn't influence it, because that was a long time ago.

**Léna** [41:16]: Okay. So, indeed, I had in mind that it was rather an anagram of video, but I also wondered, since there isn't necessarily any video, at least in the first versions, what it corresponded to.

**Thomas Baignères** [41:17]: Well, as a startup, it was a very long time ago, actually. So, it didn't really influence it, actually, because... So first of all, we knew we were at AWS. What I found dishonest at the time was that journalists had said 'we discovered they're at AWS'.

**Léna** [41:29]: So, okay. It started in 2019. So, between 2017 and 2019, basically, it was kind of the beginnings of development.

**Thomas Baignères** [41:33]: It was written in seven different places on our website.

**Léna** [41:35]: Yes, you didn't hide it.

**Thomas Baignères** [41:36]: We never hid it, we were always transparent about it.

**Léna** [41:38]: How did you get to a first version?

**Thomas Baignères** [41:38]: So the 'we discovered they're at AWS' thing, well, to discover it, you just have to go to, basically, the homepage of the site. Well, it took... Before 2017, it was essentially R&D. The homepage, I'm exaggerating a bit, but it's the second page of the site. It was time spent at the whiteboard, security proofs. Well, the word 'discover' is a stretch. Work that really closely resembles what we were doing at the time. So that, I found despicable. Yes, it's dishonest. We were crypto researchers. It's dishonest because it implies we also tried to hide things. When I say at the time, we were researchers, it was during our PhDs, where really... What wasn't explicitly said, but honestly, if you read between the lines, that's what you understand. We spent our days doing research. The work time we devoted to what would become Olvid looked like that. Well, anyway. And above all, it's really within everyone's reach to know where the servers are. You really don't need a cybersecurity degree to be able to see it. Then there were two years, from the moment we had a kind of demonstrator coded in Python, absolutely haphazardly, command line, we said, OK, now we have something. And again, the technical argument was always the same. So, somewhere, what we did, what we do in these cases, is to say, OK, very well, we let a little bit of the wave pass, we let 48 hours of massacre pass, and then we said, we're going to respond. We leave CryptoExperts and spend two years coding the first iOS clients, so for Apple, Android. So, we took all the questions we saw on social networks, we compiled them, we said, OK, one by one, we're going to answer point by point. And that, we started from scratch. We start from zero lines of code and redo the entire tech stack, so network, encryption, even the interfaces. Saying, here, the answers will suit you or they won't. That's what we're able to tell you about these things. I learned to code interfaces. And it worked out pretty well, actually. We did absolutely everything with Mathieu. He did the entire Android part. Because in any case, in 48 hours, I don't have percentages to give because we didn't have the means to measure it, but it really died down very quickly. Plus the server part. I took care of the iOS part. So that makes, at the time, when we released the first versions, I don't remember anymore, on the order of 150,000 lines of code, something like that.

**Léna** [42:49]: Yes, of course.

**Thomas Baignères** [42:50]: So then, there are things where I regularly talked about the servers at A.W.S. We keep bringing that up at every opportunity, with every version.

**Léna** [42:53]: And the initial finding was that, overall, end-to-end encryption with the existing players on the market, namely WhatsApp and Signal, wasn't holding up?

**Thomas Baignères** [42:56]: And I think those are interests that are certainly divergent from ours, who enjoy constantly challenging these things. I think the impact is quite low. So, in fact, security is two things. I recommend that these people save time and work on their own solutions. That is to say, in the marketing message, surprisingly, everyone talks about end-to-end encryption.

**Léna** [43:09]: But historically, what motivated this technical choice?

**Thomas Baignères** [43:10]: And it's actually paradoxical, because when we talk about encryption, we're already talking about something technical.

**Léna** [43:13]: And maybe you didn't even ask yourselves the question because you had to...

**Thomas Baignères** [43:14]: In reality, if we take a step back and if we weren't talking about encryption, if it hadn't been, let's say, democratized by the marketing of WhatsApp or Signal, we wouldn't be talking about encryption, which is really something very technical in cryptography.

**Léna** [43:15]: We asked ourselves the question.

**Thomas Baignères** [43:17]: We asked ourselves the question. In fact, we really need to go back to the very beginning. When we started coding the server side, it was twenty seventeen. We might have talked about private conversation. Honestly, at that time, and I mean at that time, otherwise I'll get crucified, no European cloud was, in terms of cloud, meaning the software layer on top of the hardware layer, at the level of A.W.S. In fact, the idea people have of a private conversation, I think, is that they imagine going into a room that maybe looks like this one, maybe removing the microphones, and talking. And no one can listen in. In fact, there wasn't a single player in the world at A.W.S.'s level at that time. So, we know who we're talking to. Period. And we know that no one else is listening.

**Léna** [43:44]: That makes sense.

**Thomas Baignères** [43:44]: Those are the two things I just mentioned. And we say, security, we guarantee it through our cryptography; availability, it's guaranteed by the best in the world. We know who we're talking to—that's the authenticity of the person on the other end. And we know there's no microphone—bad example, but no one else can listen. At that time, we don't know how things will turn out. So those are two aspects: authenticity and confidentiality. But in any case, we know one thing: if a solution doesn't deliver, if we send a message that doesn't arrive on the other side, you're dead. Security is two things. Confidentiality is encryption. Regardless of the quality of the encryption, all that. And everyone talks about it. WhatsApp talks about it, Signal talks about it, everyone talks about it. People say to themselves, yes, but my message never arrived. And that's end-to-end. You uninstall us immediately. And we can come back to what that means later. And if it doesn't arrive within three hundred milliseconds, roughly, you uninstall us almost as quickly. Roughly speaking, there's no server somewhere playing a role in the cryptography. So we just need something that works. However, authentication—knowing who we're talking to—on Signal, on WhatsApp, on many messaging apps that do end-to-end encryption, authentication is not end-to-end at all. So at the beginning, we tell ourselves, we need a cloud layer that lets us write as little code as possible for the server side. One that can scale on its own. And when I say on its own, really on its own, I have an example to give. What does that mean concretely? When we get in touch with someone on WhatsApp or Signal, we go through a phone number. And that, there you go, and there's still—let's give Mathieu his due, a developer who, in addition to the Android version, the Android client, has to code and maintain the entire server infrastructure. Our application contacts a centralized directory of the solution that gives us the keys, the recipient's public keys. We are two. And at some point, we're forced to simplify life as much as possible. And this recipient's public key, we hope it's really the recipient's public key and not another public key whose private key has been compromised by a third party.

**Léna** [44:41]: Yes, to outsource, of course. The justification, in any case, makes sense.

**Thomas Baignères** [44:47]: And in fact, there are all kinds of attacks based on this simple idea that ultimately, there's an intermediary who himself—this directory I was talking about—depends on other intermediaries, on the S.M.S. network.

**Léna** [44:48]: And so, twenty seventeen, in the meantime, the European ecosystem has developed somewhat in terms of cloud. You didn't migrate little by little.

**Thomas Baignères** [44:59]: Anyway, there are all kinds of intermediaries that mean authentication is not end-to-end.

**Léna** [45:00]: In any case, you're getting pretty torn apart on this topic.

**Thomas Baignères** [45:00]: So, we didn't do it completely. And in fact, we're going to do better than that. And suddenly, we find ourselves in a model where we're not entirely sure who we're talking to. Because one of the reasons pushing us today to... Well, it's not today, actually.

**Léna** [45:07]: How did you react back then?

**Thomas Baignères** [45:08]: Technologically, we don't know, actually, except by trusting the third party, the directory. These aren't things we've been preparing for a year and a half or two years.

**Léna** [45:10]: Did that influence, specifically, the fact that today you're with Clever Cloud?

**Thomas Baignères** [45:12]: We said we were doing the work, that we were going to contact... So we don't really know who we're talking to. However, we know it's super encrypted to that person. So it didn't influence, because it was a long time ago, somewhere. Anyway, people who know how to do it, and Clever Cloud. It makes no sense. Well, back when we were a startup, it was a very long time ago, actually. In fact, authentication is an absolute prerequisite to confidentiality. I always say Clever, Clever, that's for Clever Cloud. Those people know how to do it. They can do things we can't do or don't want to do anyway, because it's a job in itself to build this hyper-resilient, hyper-stable cloud layer that lets us say, OK, we're safe. What we did was say, well there you go. So it didn't really influence, actually, because the... The idea must be to protect against the network in its entirety, including our own server infrastructure or any server infrastructure, actually. So first of all, we knew we were at A.W.S. What I found dishonest at the time was that journalists had said "we discovered they're at A.W.S." And we must be able to tell people, there you go, if you use this solution and you follow the process in the app, you know, scientifically, we can prove to you. If there's a part of our infrastructure with them, it will work. It was written in seven different places on our website. So they know how to do that.

**Léna** [45:35]: Yes, you didn't hide it.

**Thomas Baignères** [45:36]: We never hid it, we've always been transparent about it. So we've known each other for a while, we've been working together for a while. So the "we discovered they're at A.W.S." thing—well, if you want to discover, to discover, you just go to, roughly, the homepage of the site. It's not about saying, in the end, we'll take everything at A.W.S. and move it all to Clever Cloud. The point is that when you have a message from Alice, you have the cryptographic guarantee that Alice sent it to you and that no one other than her and you can read it. The homepage—I'm exaggerating a little—but it's the second page of the site. Why don't we do that? Because we want to do better than that. In fact, if you think about it, A.W.S. is sovereign from the Americans' point of view. Well, the word "discover" is convenient. It's as simple as that. So I found that despicable.

**Léna** [45:52]: If we really picture it big so that all our listeners can understand, let's imagine we have a safe with information inside.

**Thomas Baignères** [45:53]: Yes, it's dishonest. And we have lots of users in the United States, for example. It's dishonest because it suggests we also tried to hide things. In fact, we have to do better than that. What wasn't explicitly said, but honestly, if you read between the lines, that's what you understand. We should say that instead of centralizing where messages transit, we need to be able to do multi-server.

**Léna** [46:00]: Tell me if I've got it right because I'm picturing a lot.

**Thomas Baignères** [46:02]: Anyway, and above all, it's really easy for anyone to know where the servers are.

**Léna** [46:04]: We have a safe with our information inside, our message.

**Thomas Baignères** [46:05]: So, having a multi-cloud infrastructure, as we call it internally. You really don't need to have studied cybersecurity to see that.

**Léna** [46:08]: There, we're sure that what's in the safe is secure, since it's double-locked.

**Thomas Baignères** [46:09]: You see the idea, it's to say, there are some in the U.S., some in Asia, some in Europe. And again, the technical argument was always the same.

**Léna** [46:13]: There are keys everywhere and codes.

**Thomas Baignères** [46:13]: And you change cloud provider? So, in a way, what we did, what we do in those cases, is say, OK, fine, we let the wave pass a little, we let 48 hours of massacre go by, and then we said, we're going to respond. Eventually, it will be W.S., maybe with a cloud layer, Clever Cloud on W.S., for our American friends.

**Léna** [46:15]: However, the courier who's going to take this safe to my recipient, we're not sure he'll deliver it to the right recipient, actually.

**Thomas Baignères** [46:21]: In Europe, obviously, we're going to switch to sovereign infrastructure in the European sense of the term. Which wouldn't be a problem, because the safe, actually, the question is who has the code? So, we took all the questions we saw on social media, we compiled them, we said, OK, one by one, we're going to answer point by point. The idea, actually, is to say, if at some point we have guys like our friend Donald Trump, we only have friends, that's great, he trips over himself when it comes to A.W.S. and says, I'm going to shut down Olvid's infrastructure, and we'd say, it's not a big deal, your American friends, who is able to open it? If it's the recipient, there's no problem. Actually, the problem is before. That is to say that in all the demonstrations, they start exactly like the ones you just gave. Saying, here, the answers will suit you or they won't. We say, we have a safe, but the question is where does it come from? That's what we're able to tell you about these things.

**Léna** [46:37]: Who? I bought a safe myself.

**Thomas Baignères** [46:38]: And it worked pretty well, actually. Because in any case, in 48 hours, I don't have percentages to give because we didn't have the means to measure it, but it really calmed down very quickly. No longer having access to Olvid, it works less well. You bought it. If you bought it, that is, you who knows the code, your recipient won't be able to open it. Yes, but it doesn't impact all clients. But it doesn't impact European users. In reality, that's how it works. And finally, ideally, I don't know if we'll get there, but ideally, it would be to allow each user to say, I have the choice, I want to use Olvid with the infrastructure in Paris, Madrid, Berlin, New York, I don't know. It's your recipient who buys a safe and what he wants is to give it to you so you can put the information you want to send him inside.

**Léna** [46:49]: Yes, of course.

**Thomas Baignères** [46:50]: So then, there are things that, regularly, I was talking about servers at A.W.S., that, we keep bringing up at every opportunity. So, your recipient, he's going to have the safe delivered. And that, I think those are interests that are... And there, there's your delivery guy who says, here, here's the safe, I promise you it's the right one, that it's the one sent to you. Very certainly divergent from ours who enjoy always challenging these things. That's really what we want to achieve. And with companies like Clever, I think we're able to do that. I think the impact is quite low. That's exactly where the problem lies. I recommend these people save time and work on their own solutions. Because if he gives a safe whose code he has, you put your information inside, you close it, and you have no way of knowing who is able to open it.

**Léna** [47:06]: Interesting. Clever, overall, do they have their servers mainly in France? But historically, what motivated this tech choice?

**Thomas Baignères** [47:10]: Well, they are capable. Well, they have servers in France, but they are capable of putting this cloud layer on sovereign infrastructure in the sense of the country where we're going, actually.

**Léna** [47:13]: And maybe you didn't even ask yourselves the question because you had to...

**Thomas Baignères** [47:13]: That's exactly the problem. What we do is give people the ability to make sure that the safes they have actually come from the person they have in mind.

**Léna** [47:15]: We asked ourselves the question.

**Thomas Baignères** [47:17]: We asked ourselves the question. Actually, we really have to go back to the very beginning. Okay. So they are able to move. So they do real sovereignty, but not just sovereignty at the level, when we look at our own name, they can go to a country and say you have an infra,

**Léna** [47:22]: Okay, that's clear.

**Thomas Baignères** [47:23]: When we start coding the server part, we're in 2017.

**Léna** [47:25]: And so, the choice at Olvid, overall, is to have a solution without a directory.

**Thomas Baignères** [47:28]: Honestly, at that time, and I mean at that time, otherwise I'll get slaughtered, no European cloud is, in cloud terms, at the level of A.W.S., meaning the software layer on top of the hardware layer. There you go, we give you the software layer that allows your infrastructure to be a super infrastructure. That's exactly it. Because as soon as there's a directory, actually, what's it for? It's precisely to distribute the safes. And there are companies like us, actually, capable, at the limit, of deploying a completely sovereign messaging system for a country. And then, there's a virtuous circle, removing the directory means we no longer need to ask for personal data. In fact, there's no player in the world at A.W.S.'s level at that time. And when we say completely sovereign, it's that we give them the keys to the truck. Why do solutions like Signal and WhatsApp ask for them? Not at all. That is to say, there's real honesty in the approach.

**Léna** [47:44]: That makes sense.

**Thomas Baignères** [47:44]: It's because when you want to get in touch with someone, at some point you have to say who with. And we say, we guarantee security through our cryptography. That's also what made us get along very well.

**Léna** [47:48]: Okay.

**Thomas Baignères** [47:48]: So, you need an identifier that pre-exists. Availability is guaranteed by the best in the world. To be able to say to the directory, actually, I'd like the safe of that phone number there.

**Léna** [47:51]: If we shift a bit to the sales cycle of the Olvid product, historically,

**Thomas Baignères** [47:53]: At that time, we don't know how things will go. There you go, in a standard market where everything goes well, Signal or WhatsApp will do their job and will give the right safe. But in any case, we know one thing, it's that a solution that doesn't arrive, we send a message that doesn't arrive on the other side, you're dead. But for that, you have to be able to say, you, when you want to contact me on one of these solutions, I'd like Thomas's safe corresponding to that oh six. Regardless of the quality, the encryption, all that.

**Léna** [48:02]: How much time was there between development and Olvid's first customer?

**Thomas Baignères** [48:05]: People say, yeah, but my message never arrived. We uninstall you immediately. An eternity.

**Léna** [48:08]: An eternity, oh yeah.

**Thomas Baignères** [48:09]: So actually, as we saw it, it was an eternity. And if it doesn't arrive within 300 milliseconds, basically, we uninstall you just as fast. So, there's no such thing. First of all, there was an eternity because at the beginning, we had nothing to sell.

**Léna** [48:13]: There's no such thing.

**Thomas Baignères** [48:13]: So, you just need something that works.

**Léna** [48:14]: And overall, that was the structuring point at the beginning.

**Thomas Baignères** [48:15]: So, at the beginning, we tell ourselves, we need a cloud layer that allows us to have as little code as possible to write for the server side. When we launch the app in 2019, there is no paid option. And basically, the marketing, if we can call it that, is, well, here you have an instant messaging app that does end-to-end security, so encryption, authentication.

**Léna** [48:19]: That's your stance and you built everything around that.

**Thomas Baignères** [48:21]: That will be able to scale on its own. And when I say on its own, really on its own, I have an example to give.

**Léna** [48:24]: OK. Is there no other messaging app in the world that works on this principle, or just not the big ones?

**Thomas Baignères** [48:27]: And that, there you go, and there is still, let's give credit to César, Mathieu, a developer who, in addition to the Android version, the Android client, has to code and maintain the entire server infrastructure. There's nothing to sell, it's really free. But we got slammed. We got slammed because there are people who are quite right to say, but that's not possible. Well, not the big ones. There's bound to be one somewhere, because messaging apps, from the beginning of time until today, we've seen some arrive, others disappear. You're operating at a loss there. And actually, the answer is well yeah. We're two. And at some point, we're forced to simplify life to the maximum. We're at a loss, but we need to get known.

**Léna** [48:41]: Yes, to outsource, of course.

**Thomas Baignères** [48:42]: There are always some and I don't even claim to know them all. Well, we were at a loss. We had 12 users. So, it didn't cost much. Because there are really a lot of them.

**Léna** [48:45]: The justification, in any case, makes sense.

**Thomas Baignères** [48:46]: But yes, at that time, each user had a cost and strictly decreased the little funds we had. Sometimes, they are used in a hyper marginal way, because it's complicated.

**Léna** [48:48]: And so, 2017, meanwhile, the European ecosystem developed a bit in terms of cloud.

**Thomas Baignères** [48:51]: I couldn't claim that none exist. There is a relatively recent messaging app called SimpleX Chat. But we absolutely had to make this thing known. So, it was a gamble in a way. It's not huge compared to everything else.

**Léna** [48:58]: You didn't do the migration little by little.

**Thomas Baignères** [48:58]: Nothing to do with our friend Elon's social network. It was somewhat obvious that we would one day manage to build something that would sell.

**Léna** [49:00]: In any case, you're getting pretty massacred on this topic.

**Thomas Baignères** [49:01]: Yes. Well, friend. But yes, at the beginning, we had absolutely nothing to sell. Anyway. Which would drive Cédric completely crazy. Who has a similar mode of operation, but which doesn't force, if I read their protocol correctly, which doesn't force real authentication of the famous boxes or the famous vaults that you were talking about earlier.

**Léna** [49:07]: How did you react at the time?

**Thomas Baignères** [49:09]: Well, there you go.

**Léna** [49:10]: Did it influence, precisely, the fact that today, you are at Clever Cloud?

**Thomas Baignères** [49:10]: And so the first thing historically that we did and sold is calls. And it's something that even today, it's the second thing after AWS that we get slammed about on social media all the time, it's you'll never make it since your calls, making a call on Olvid, an encrypted call, is a paid option. So, it didn't influence, because it was a long time ago, in a way. Well, in startup time, it was a very long time ago, actually. That is to say that we do have a vault that didn't go through a third party, in any case, not through a centralized directory. So, it didn't really influence, actually, because the... But we don't have a cryptographic guarantee that it comes from the right person. So first of all, we knew we were at AWS. Where it's free, I insist with quotes on free, most solutions are. What I found dishonest at the time was that journalists had said "we discovered they are at AWS". But they are on a nevertheless similar model. They give the possibility to do what we do, but they don't force it. But for us, it was historically what allowed us all of a sudden to switch from a purely free loss-making model to a model that started generating revenue. It was written in seven different places on our website. We did what was necessary so that, roughly,

**Léna** [49:35]: Yes, you didn't hide it.

**Thomas Baignères** [49:36]: We never hid it, we were always transparent about it. When we reached the end of the process or processes, because we have several to get in touch on Olvid, we have a systematic guarantee of authenticity and confidentiality. So the "we discovered they are at AWS" thing, well if to discover, to discover, you just have to go to, roughly, the homepage of the site.

**Léna** [49:42]: And how do you price a call, exactly?

**Thomas Baignères** [49:46]: The homepage, I'm exaggerating a little, but it's the second page of the site. If even today I ask myself the question. Mathematical guarantee, well cryptographic. That, to my knowledge, let's say at another level, there is no other. It's complicated because actually, pricing depends a lot on the person you have in front of you. Well, the word discover is convenient. So that, I found that despicable. Yes, it's dishonest.

**Léna** [49:54]: OK.

**Thomas Baignères** [49:54]: It's dishonest because it suggests that we also tried to hide things.

**Léna** [49:55]: And it's clear.

**Thomas Baignères** [49:56]: If I could, I mean, it would be free for families with their children, because that's not what it's about. What wasn't explicitly said, but honestly, if you read between the lines, that's what you understand.

**Léna** [49:59]: When you start overall between 2017 and 2019, you start without fundraising.

**Thomas Baignères** [50:02]: Well, anyway. And it would cost very, very much for those who absolutely need it, whose life depends on it. And then above all, it's really within everyone's reach to know where the servers are.

**Léna** [50:04]: How did you finance the very beginning of the project?

**Thomas Baignères** [50:06]: You really don't need to have studied cybersecurity to be able to see it. But it's not possible to do things like that. I think I had sold my car. And then, somewhere, it's not necessarily fair either. And again, the technical argument was always the same. Well, I don't think so. It's hyper complicated, honestly. So, somewhere, what we did, what we do in these cases, is to say, OK, very well, we let the wave pass a little bit, we let 48 hours of massacre pass, and then we said, we're going to answer. What I did, well there is an ecosystem in France that allows starting startups, starting them. We aligned ourselves a bit with certain semi-general public cybersecurity offers. In France, I think there is really everything you need. There was a lot of guesswork involved, actually. Yes, of course. There is no magic formula. So, we took all the questions we saw on social media, we compiled them, we said, OK, one by one, we're going to answer point by point.

**Léna** [50:26]: And is that still evolving today?

**Thomas Baignères** [50:28]: It's evolving, yes, but because now, the offer is much more fleshed out than at the time. By saying, here you go, the answers will suit you or they won't. There are not just calls.

**Léna** [50:33]: OK, so just if we go back overall to how you went to market to sell the different products.

**Thomas Baignères** [50:35]: That's what we can tell you about those things. And it actually worked out pretty well.

**Léna** [50:40]: So, there's a free offering for the average citizen.

**Thomas Baignères** [50:41]: Because in any case, in 48 hours, I don't have percentages to give because we didn't have the means to measure it, but it really dropped back down very quickly. It's installing. It's installing. Olvid on the App Store, on Google Play, or on our website. Well, there you go.

**Léna** [50:49]: Yes, of course.

**Thomas Baignères** [50:50]: So then, there are things that, regularly, I talked about the servers at A.W.S., we keep bringing that up at every opportunity. We install it, we use it completely free. And I insist, it's very important to me. For me, it's the only messaging app that's really free. And that, I think those are interests that are... Because there's no data collected. Very certainly divergent from those of others who play around. There's no data collected. Impossible.

**Léna** [51:01]: Okay.

**Thomas Baignères** [51:01]: Always bringing these things back up, I think the impact is quite low.

**Léna** [51:01]: So, that's free. There's a freemium model where certain features are paid.

**Thomas Baignères** [51:03]: I recommend these people save time and work on their own solutions. Absolutely. And the two paid features, let's say for the general public, are calls and multi-device.

**Léna** [51:09]: But historically, what motivated this tech choice? And maybe you didn't even ask yourselves the question because you had to...

**Thomas Baignères** [51:13]: The ability to get in touch with someone on their phone, their smartphone, to get home on their P.C. or their Mac, open Olvid, and pick up the conversation where we left off.

**Léna** [51:15]: We asked ourselves the question.

**Thomas Baignères** [51:17]: We asked ourselves the question. Actually, we really have to go back to the very beginning. When we started coding the server part, we were in 2017. Actually, having that fluidity across two, three, four, five different machines. Honestly, at that time, and I mean at that time, otherwise I'll get slaughtered, no European cloud is, in terms of cloud, so the software layer on top of the hardware layer, at the level of A.W.S.

**Léna** [51:28]: Yes, because there, you have several devices to authenticate, precisely. And a business offering that is the core of users today or not? Or is it distributed?

**Thomas Baignères** [51:38]: So, it was... When we launched the business offering, that's what suddenly really moved us into another category as a company. Actually, there is no player in the world who is at the level of A.W.S. at that time. Not even close.

**Léna** [51:44]: That makes sense.

**Thomas Baignères** [51:45]: And we say, security, we guarantee it through our cryptography, availability, it is guaranteed by the best in the world. And actually, the two go up in parallel, I would say. Actually, there's a surprising thing that's been happening for a while. At that time, we don't know how things will go, but in any case, we know one thing, it's that a solution that doesn't arrive, we send a message, it doesn't arrive on the other side, you're dead. There's one thing we had never really worked on, it's in-app purchases, as we call them, so the ability to buy calls or multi-device within the app. Because we had always told ourselves, it will never work, the general public doesn't buy this kind of stuff. Regardless of the quality, the encryption, all that, people say to themselves, yes, but my message never arrived. We're very happy that they use the app for free. We get uninstalled immediately. And calls, all that. And if it doesn't arrive within 300 milliseconds, roughly, we get uninstalled almost as fast. We reworked them, we reworked their design, different things, just to put things forward in a less naive way. So, we just need something that works. So, at the beginning, we tell ourselves, we need a cloud layer that allows us to have as little code as possible to do for the server part, which will be able to scale on its own. Following users who told us 'But how can I buy a license?' We tell them 'But you go into the app and you go into the 37th menu at the top left. And when I say on its own, really on its own, I have an example to give.' And there, there's a 'Buy' button. They say '37th menu? And that, there you go, and there's still...' So, we did that correctly. We'll give credit to Caesar, Mathieu, a developer who, in addition to the Android version, the Android client, has to code and maintain the entire server infrastructure.

**Léna** [52:30]: In terms of the X, it wasn't simple at the beginning.

**Thomas Baignères** [52:34]: That's kind of you to say it that way. And so, we redid the work. There are two of us. And it exploded in a certain number of countries. And at some point, we had to simplify things as much as possible.

**Léna** [52:41]: Yes, to outsource, of course.

**Thomas Baignères** [52:41]: In France, not really, because it's not particularly.

**Léna** [52:45]: The justification, in any case, makes sense. From the App Store, in France, generally, the French are quite... And so, 2017, meanwhile, the European ecosystem has somewhat developed in terms of cloud. They have a lot of trouble moving to paid on certain apps or even certain modules within apps, unlike other cultures where, actually, it's logical and normal to pay for apps or in-app services, precisely. You didn't do the migration little by little? Well, yes. You did do the migration little by little? Well, yes. But so, yes, you generally get a bit slaughtered on this topic, which is less the case in France, and it's cultural.

**Thomas Baignères** [53:07]: I also think there's a perceived risk.

**Léna** [53:07]: How did you react at the time?

**Thomas Baignères** [53:09]: Because if we look at the countries where it worked,

**Léna** [53:10]: Did that influence, precisely, the fact that today, you are at CleverCloud?

**Thomas Baignères** [53:11]: We can possibly have ideas about why they need to have secure calls. So, it didn't influence, because it was a long time ago, somewhere. Yes, of course. The United States and Russia, to name the two biggest, where we went from almost zero users to many more. Well, in startup time, it was a long time ago, actually. So, it didn't really influence, actually, because the...

**Léna** [53:22]: It's super interesting that one of your first markets was the United States.

**Thomas Baignères** [53:26]: So first of all, we knew we were at A.W.S. Honestly, we were surprised. That is to say that when we saw the progression curve... What I had found dishonest at the time was that journalists had said 'we discovered they are at A.W.S.'

**Léna** [53:30]: You hadn't anticipated that.

**Thomas Baignères** [53:31]: Not really. And I think we have two extraordinary salespeople. It was written in seven different places on our website. In addition to those who are really committed by Olvid, it's our friend Donald.

**Léna** [53:35]: Yes, you didn't hide it.

**Thomas Baignères** [53:36]: We never hid it, we were always transparent about it. So the 'we discovered they are at A.W.S.' thing, well to discover, to discover, you just have to go to, roughly, the homepage of the site. There you go, and our friend Marc, who every time there are new terms of service for WhatsApp, or every time Mr. The homepage, I'm exaggerating a little, but it's the second page of the site. Donald Trump does something, roughly, people end up getting a bit scared. Well, the word 'discover' is an easy target. So that, I had found despicable. And so, globally... They worry, actually, about their own communication. Yes, it's dishonest. It's dishonest because it suggests that we also tried to hide things. There you go, so I think all serious cybersecurity players, somewhere, benefit from these two salespeople. Which was not explicitly said, but honestly, if you read between the lines, that's what we understand.

**Léna** [54:01]: But overall, it kind of exploded in the United States since Donald Trump's election.

**Thomas Baignères** [54:02]: And above all, it's really within everyone's reach to know where the servers are. You really don't need to have studied cybersecurity to be able to see it.

**Léna** [54:06]: Before, it wasn't as much the case. That makes sense.

**Thomas Baignères** [54:10]: And again, the technical argument was always the same.

**Léna** [54:10]: Okay, so the model for businesses is different again?

**Thomas Baignères** [54:14]: So, in a way, what we did, what we do in these cases, is say, okay, very well, we let the wave pass a little, we let 48 hours of carnage go by, and then we said, we're going to respond. Yes, in fact, it's the third one. That one, in fact, allows us... First, to understand the thing, to get back to the fundamentals of Olvid, there's one thing that strikes you right away when you use the app: getting in touch with someone is very different than on other apps. So, we took all the questions we saw on social media, we compiled them, we said, okay, one by one, we're going to answer point by point. Saying, here, the answers will work for you or they won't. On other apps, everything is automatic. It works by itself. That's what we can tell you about these things.

**Léna** [54:36]: You just enter your number.

**Thomas Baignères** [54:37]: We enter a number, we share our address book, so along the way, personal data of people who haven't necessarily agreed to us sharing it, but that's just how it works, it's a done deal. And it actually worked pretty well, in fact. Because in any case, in 48 hours, I don't have percentages to give because we didn't have the means to measure it, but it really died down very quickly. And after that, it works by itself because there's actually this directory that acts as an intermediary and introduces people to each other.

**Léna** [54:49]: Yes, of course.

**Thomas Baignères** [54:50]: So then, there are things that, regularly, I was talking about the servers at A.W.S., that, we keep bringing up at every opportunity. It's both a security flaw and a virality phenomenon that some find practical, that others, like me, find detestable. And that, I think those are interests that are... Very certainly divergent from ours, who are having fun. I hate the idea that I need people to know who I need to talk to. Always bringing these things back up, I think the impact is quite small. I recommend these people save time and work on their own solutions. On Olvid, it's very different. When you launch the app, you have no contacts.

**Léna** [55:09]: But historically, what motivated this technical choice?

**Thomas Baignères** [55:10]: It's not a bug, it's a feature. That's why we call it a private messenger.

**Léna** [55:13]: And maybe you didn't even ask yourselves the question because you had to...

**Thomas Baignères** [55:13]: That is, we give the user the means to say 'I want to talk to such and such person that I potentially have in front of me at that moment, it takes 3 seconds to get in touch, you don't even need to know that person's phone number,'

**Léna** [55:15]: We did ask ourselves the question.

**Thomas Baignères** [55:17]: We asked ourselves the question. In fact, we really have to go back to the very beginning. When we start coding the server part, we're in 2017. To get in touch in 3 seconds by, for example, doing a double Q.R. code scan while showing each other the apps. Honestly, at that time, and I mean at that time, otherwise I'll get slaughtered, no European cloud was at A.W.S.'s level, meaning the software layer on top of the hardware layer. Once we did that, after that it works by itself. So then, getting in touch is simple. But above all there's one thing, it's that it's super easy not to get in touch with someone. That is, I mean by that, when you install an app like Telegram, for example, today, when you enter your phone number, even if you don't enter your address book, you don't give Telegram access to your address book. In fact, there isn't a single player in the world at A.W.S.'s level at that time. Not one. And we, we say, security, we guarantee it through our cryptography, availability, it's guaranteed by the best in the world. Suddenly, we have lots of people saying 'Hey, but you're trying Telegram.' Why? Because they, they shared your number with Telegram. At that time, we don't know how things will turn out, but in any case, we know one thing, it's that a solution that doesn't arrive, you send a message, it doesn't arrive on the other side, you're dead. And so, when you hand it over, Telegram knows that in fact, you might be interested in such and such person. So, you know. In fact, all this virality, I for one think that's... Regardless of the quality, the encryption, all that, people say to themselves, yes, but my message never arrived. That can be useful for all sorts of things.

**Léna** [56:05]: It's to get the user onto the app.

**Thomas Baignères** [56:07]: Exactly. You get uninstalled immediately. The thing is, you're constantly being solicited, etc. And if it doesn't arrive within 300 milliseconds, roughly, you get uninstalled almost as fast. I advocate for a world where the app is at the service of the human and not the other way around. So, you just need something that works. That's it.

**Léna** [56:14]: It's an absolutely bigger theme.

**Thomas Baignères** [56:15]: So, at the beginning, we tell ourselves, we need a cloud layer that allows us to have as little code as possible to write for the server part, which will be able to scale by itself.

**Léna** [56:16]: Yes, but generally against the grain of what the G.A.F.A.M.s and other giants are working on to develop apps so that we end up serving them instead.

**Thomas Baignères** [56:23]: And when I say by itself, really by itself, I have an example to give. And that, well, and there's still... We have to give credit to César, Mathieu, a developer who, in addition to the Android version, the Android client, has to code and maintain the entire server infrastructure. I don't know if it's really against the current. It was when we started. Today, I'm not sure it is as much. If we look even, well not even, at a company like Apple for example, when we look at their latest W.W.D.C., we see to what extent in fact we are two. And at some point, we are forced to simplify life to the maximum.

**Léna** [56:41]: Yes, to outsource, of course.

**Thomas Baignères** [56:44]: Somewhere, despite the giant aspect, and I find we associate them way too much with other companies, whereas they have a completely different business model, we see to what extent they make an effort to precisely allow people to disconnect,

**Léna** [56:45]: The justification, in any case, makes sense. And so, 2017, in the meantime, the European ecosystem has developed a bit in terms of cloud. You didn't do the migration little by little?

**Thomas Baignères** [56:59]: Not being forced to go back to their products all the time, etc. So, there are people who joined us in 2019. And we see it as developers, because they put a lot of obstacles in our way, precisely to avoid building apps that allow going in a direction that is really detrimental to the end user. So, we have Cédric Sylvestre who joined us and Jacques-André Bondy joined us too. Basically, we can't, in my opinion, build a company with two profiles that are still very, very similar. They haven't reached the end yet. Two PhDs in crypto who don't know much about business development, although Mathieu certainly still has things I don't know, he's so good. But I think we have to give them credit for that. There are mastodons that make these efforts. But anyway, there are marketing issues, go-to-market, business plans. There are people who work with conviction too in the big companies.

**Léna** [57:27]: No doubt, that's for sure.

**Thomas Baignères** [57:27]: There are tons of things we can obviously learn to do.

**Léna** [57:29]: Your first clients were public sector clients.

**Thomas Baignères** [57:30]: But it's much better to surround yourself with people for whom it's their job, who do it well and who avoid pitfalls.

**Léna** [57:32]: On your website, you mention the RAID. That was the first client who trusted you and who said...

**Thomas Baignères** [57:37]: So we surrounded ourselves with the best possible people. They weren't the first, actually. We were four in two thousand nineteen. They did this very early in our company's life, and I will always be extremely grateful to them.

**Léna** [57:42]: And did you know each other before, or did you make a call to...

**Thomas Baignères** [57:45]: And it was an incredible experience meeting people like that.

**Léna** [57:45]: Well, we knew each other.

**Thomas Baignères** [57:46]: We knew each other beforehand. I think that, regardless of the field in which you launch your startup, it's really not just anyone. It was very intimidating.

**Léna** [57:54]: He must have been intimidated by a cryptographer too.

**Thomas Baignères** [57:54]: Partnering with people you can work with. They don't necessarily have to be friends at first; they inevitably will if you manage to get along.

**Léna** [57:56]: No, in the RAID, he wasn't intimidated.

**Thomas Baignères** [57:59]: Today, we're absolutely friends.

**Léna** [58:01]: That's what you think. I don't know.

**Thomas Baignères** [58:03]: But I think it's very important to surround yourself with people who are stronger than you and whom you trust immensely. But no, they trusted us early on and we will always be grateful to them. For that and for many other things, by the way. Both are fundamental because it's not easy, honestly, it's not simple. But they weren't the first. But yes, let's say the public in France was, at one point in our life, clearly, it must have made up seventy-five percent of our revenue at one time. There are inevitably moments of stress. Whether things are going badly or even when they're going well, because you don't want to miss the boat when things are going well. Well, that's no longer the case today because big companies have gotten into it too. And those stressful moments, if you're not with people who are, let's say, wired to perfection, who manage to stay calm in complicated moments, people you trust, where you tell yourself, these things need to be done, I know who will handle them. So, they also started selling abroad because somehow, we manage to make the point that what we created is technology, it's science. And that if security is guaranteed by science, then this security has no borders. Really well. Better than if I did it myself. It's extremely important.

**Léna** [58:37]: Yes, of course.

**Thomas Baignères** [58:39]: It's not just that we're safe because we're French.

**Léna** [58:39]: So, overall, Jacques-André, he's rather...

**Thomas Baignères** [58:40]: Actually, that's not the point.

**Léna** [58:43]: Does he today have that marketing hat that was his background?

**Thomas Baignères** [58:43]: We're safe because it's math that guarantees your data won't go all over the place.

**Léna** [58:48]: And same for...

**Thomas Baignères** [58:49]: And science knows no borders. So it's a guarantee that allows us to start having a reputation both outside France as well.

**Léna** [58:51]: Cédric, who is more on the business side. Is that still the case today?

**Thomas Baignères** [58:54]: That's still the case today. It hasn't changed. Even though a lot of things are decided by the four of us, all the really crucial things are very, very often done by the four of us.

**Léna** [58:57]: The use case for a private company, well, in the public sector, obviously, they are naturally more inclined to turn to French solutions and what's more, secured in the sense of Olvid's security.

**Thomas Baignères** [59:05]: But then, in the day-to-day, each has their own...

**Léna** [59:09]: Yes, of course. And yet, you're the one wearing the C.E.O. hat today. For private companies, how did you approach the subject? How did it happen? Because it's true that it's not... You went to see them explaining, technically speaking, your differentiators. How, in any case, is it that tech profiles take on the C.E.O. hat? And the use case for a private company, what is it? Because with everything that represents today, so presences at trade shows, in the media and others. Is it executive committees that use it to talk to each other?

**Thomas Baignères** [59:27]: That's exactly it. That's exactly what we did. In fact, everything went through that and it's maybe one of the reasons why we took... Well, it doesn't displease me. I think it starts there. There are times when I wonder if it was really the right choice. So much time, let's say, to develop. Because you could say that a few years for a startup is a long time. Because it can sometimes be burdensome and it has sometimes been. But we took time because we had to explain, we had to evangelize, as they say in the industry. So, we can come back to that. But in the moments, notably, Madame Borne's directive, where there was... Which suited us very well, actually. Because it's quite pleasant to make known years of work to people who listen and who are capable of understanding. A chain of events in the press where all of a sudden, we go from a completely confidential figure to almost a public figure. So, we had a lot of interactions with R.S.S.I.s, typically, but also D.S.I.s who are interested in security or, more generally, technical people who move in the corporate world, cyber, etc.

**Léna** [59:58]: You're under the...

**Thomas Baignères** [01:00:05]: So, we pitched it an absolutely incalculable number of times. We answered a lot of technical questions behind that, etc. So, making the product known, how it works and the reasons why it works that way, that took time. Today, in our field, I think people are starting to really understand how it works and why it works that way and the benefits it can have for them. And to answer your question about use cases in companies, two use cases, at least initially essential, executive committee communication, they need an app that's super simple to use, just send a message, it should roughly resemble the habits they had before when they used other much less secure messaging apps. So it has to be simple to use, it has to be deployable automatically with M.D.M.s. And in the enterprise solution we have the means to reintroduce the notion of user directory. I've been saying for an hour that there's no directory in Olvid. In the enterprise version, we can reintroduce a directory. With the people in the company. It's the company's one. So, you end up with Olvid users in the company who can get in touch with each other in one click, automatically, thanks to the directory running in the company. So, the interests of this directory are aligned with the company, since it's the one that controls it. But they can also leave their company, go to the F.I.C., come here and get in touch with whoever they want, with someone who downloaded Olvid. Who use it for free. So that, by the way, is a monumental differentiator, I think, compared to a lot of enterprise solutions. We made a messaging app that works in enterprise, but still allows you to chat with other people, not just with people in your company.

**Léna** [01:01:41]: Okay. And overall, one of your clients is Matignon. I have no idea what that represents. Well, the Élysée. It's the Élysée.

**Thomas Baignères** [01:01:51]: I'll allow myself to say it because Emmanuel Macron made it public. Which has a huge impact for us. Obviously, we had been working with them for a while, we weren't allowed to say it, or at least we didn't allow ourselves to. It's secret. In this environment, what is not explicitly authorized is considered forbidden. It's as simple as that. And it's a culture that suits me quite well at a given moment. There's no point. We do our job.

**Léna** [01:02:17]: You do it in the shadows.

**Thomas Baignères** [01:02:18]: We do it discreetly and we do it in a way... But above all, we were so proud when we started working with them... It's not a political question. It's not about whether we're close to one party or another, because obviously... You have to go on social media. I mean, people say... Oh, but they're very close with En Marche, and so on.

**Léna** [01:02:35]: Afterwards, it makes sense. A company that started commercializing in 2021, I mean, En Marche has been in power for 10 years. So, you couldn't be close to another party. Exactly.

**Thomas Baignères** [01:02:46]: And I had no power over the decision that was made. Anyway, or almost none. I had a vote. Anyway, it was such a... It's still, when you start, let's say, from nothing, in fact. From an idea where we tell ourselves it would be incredible to create, basically, the most secure messaging app in the world, as we used to call it at one point. It would still be incredible if one day we managed to equip the president a little bit. We did it. That day, when we go home, there's a little tear in the eye. Of course, I'm amazed.

**Léna** [01:03:19]: Bravo. And now, how do you see the change of government? Do you think there are technological choices that could be called into question, since apparently, it won't be the same president anymore? We're all sure of that. How do you see it?

**Thomas Baignères** [01:03:32]: Yes, I think that could happen. But then, I think that quite independently of the political affiliation, I think that pretty much all politicians are technologically savvy or have people who will advise them by telling them, It's not about promoting French Tech. We're not in the noise which is also important. We need to promote French technologies. But here, it's just about saying that we need a tool that allows us to secure France's communications better than any other. That's the one. And luckily, on top of that, it's French. So, there's really no good reason to get rid of it. So, maybe I'm completely naive. Maybe we'll see each other again in a year and a half. I'll tell you, well, there you go, it happened. But I feel that there's strictly no reason, and above all, we also get along very, very well with people who have nothing to do with politics, who are the entire technical side of these institutions, the liaisons notably, people who work 24/7, who are brilliant here, but who told us we didn't get here by chance, who helped us progress in development too, they made us progress enormously, and above all they challenged us to death because obviously they really don't have the right to make mistakes, so they really challenged us, and it was great to work with them. And these are people who are here today, who will be here tomorrow too, so this understanding and this trust that we give them and that they give us, I think that's there. I hope it's unshakeable. Yes, of course.

**Léna** [01:04:58]: The Élysée, doesn't that include the Senate, Parliament? No, it's just the Élysée. It would also be interesting for this kind of messaging app to be democratized.

**Thomas Baignères** [01:05:10]: We do everything we can, but it's complicated because there's also a political dimension to every choice. What was done by one is harder to do by the other, or easier to do by the other, it depends. France is a very political country. When we started this adventure, I remember talking to someone who said to me 'I don't want to do politics'. Today, somehow, despite ourselves, we end up doing it. There you go, we talk to senators, we talk to deputies. We spoke out on the issues around end-to-end encryption. We explained all the harm we thought, in fact, of the pseudo-solutions that were being proposed. Anyway, it would take too long to go back to that. But there you go, we end up doing it. Somehow, despite ourselves, we would have much preferred to spend 100% of our time creating the best possible solution. In fact, that's not possible.

**Léna** [01:05:58]: You have a real role of having to evangelize, of having to democratize these topics too to the big players or at least to the target audiences which are the technical ecosystem that revolves around these institutions, around companies, obviously. And for whom it is... It also goes against everything they've been taught over the last few decades. That's clear. The public figures I found, they date from 2023. As you said, it's a whole world in the startup universe. There were already about 100,000 users in 2023. And in 2026, today, it's...

**Thomas Baignères** [01:06:36]: We've multiplied by four. I don't know how to take that. If someone had told me that when we started, I would have signed for it with both hands. It's sure that when you look at it compared to WhatsApp, it must be 2000 times less. But there you go, we are... 400,000 users. Active, so we're not talking about installs. So, these are really people who use Olvid. There you go. I'm very proud of that, but I can understand that compared to huge American solutions, there's still a bit of work to do.

**Léna** [01:07:06]: Anyway, there's still work to do and the ambition is big, but every day and every year that passes, you manage to convince, at least, more and more users. And I think that's the real point. Okay. Overall, if we project ourselves 12 to 24 months ahead, where do you want to take Olvid?

**Thomas Baignères** [01:07:30]: 12 to 24 months, I think that the notion of sovereignty, the famous multi-server, it is crucial in development. So it's really something we've been working on for a while. Earlier, I don't think I mentioned it, but for example, today, already attachments, all photos, videos, everything you can send with your message, all of that already goes through a Clever Cloud infrastructure. Okay, that wasn't the case before. It wasn't the case before, everything went through A.W.S., well almost everything. There were a certain number of things we had put in French infrastructure, but there we use A.W.S. in Paris, but when I say French infrastructure, I mean Franco-French data centers. But there you go, so this idea of saying we're going to be able to move towards... A truly sovereign cloud, that's going to be one of the major development areas. I think probably the most important one. If we have to keep one, it's that one.

**Léna** [01:08:24]: That's clear. And if we talk, obviously, we talk about artificial intelligence in every possible way today in France and around the world, overall, artificial intelligence works thanks to the amount of data it ingests and processes. Since you don't process any data, no metadata either, how do you integrate? Artificial intelligence into the product, is that even something you want?

**Thomas Baignères** [01:08:50]: Well, we can. To do it at a mass market scale, we don't know how to do it. We're thinking about it. On the other hand, at the scale of a company, we already know how to do it. So, in the enterprise version of the app, it's possible to deploy what we call bots, not Olvid. A bot is an Olvid user, but who isn't someone, but is a machine. Typically, a server, a program that's going to run in the infrastructure of the company that chose that option. Typically, a use case, we'll see Mistral, we have them work, we have their A.I. work on the company's confidential data. We create an A.I., we host it internally. How do we give access to the company's users, to the company's employees to this A.I.? We can do it via bots. Typically, we are not A.I. creators at all. I don't know much about it. But there you go, so we already allow the use of on-prem A.I.s, as we say, via a communication channel that allows us to know which A.I. you're talking to. Your question is end-to-end encrypted all the way to the A.I. Which can know, at a certain point, who is asking the question, and therefore can already wonder whether this person has the right to access such and such information. If that's the case, it does its A.I. work, it calculates an answer that is sent directly into the discussion. So in fact, we have a chat with an A.I. which is the safest chat in the world to that A.I.

**Léna** [01:10:14]: Okay, so yes, on premise, it's in the companies' infrastructures and not in Clever's or A.W.S.'s infrastructures.

**Thomas Baignères** [01:10:23]: We could potentially do things like that, but in this case, for example, all of a sudden, we need to be very transparent about the fact that the data will leave the pipe in the clear to be processed by A.I. And there, we might need to use cloud infrastructure, things like that. But there, we're in the very professional world of people who know what they're doing, who know what is acceptable and what isn't. So they make their choice based on that. And then, for the general public, maybe eventually, we'll have to see which direction it takes, but on-device A.I. So we see the efforts today, I still see them on Apple, but they're doing that work. People still consider them a bit behind compared to others, I think, on these topics. Nevertheless, given the price of their phone, we can understand, but they already allow doing a certain number of things directly on the phone. So there, if there are microscopic A.I.s on the phone doing extremely precise tasks, we're not talking about big L.L.M.s that are capable of doing everything. But maybe there are certain features that could rely on artificial intelligence and that we could allow ourselves to do because it remains closed on the user's device.

**Léna** [01:11:37]: But for example, a concrete feature for an average citizen, what would it be?

**Thomas Baignères** [01:11:41]: Summaries, translation. Typically, we arrive home to an empty house, the family group has gone wild over the weekend, while we were on a plane for 12 hours, we arrive, there are 50 messages, they give us a summary as quickly as possible. I imagine that's the kind of thing a local A.I. would be able to do on a nice iPhone.

**Léna** [01:12:00]: It's true we don't feel like reading 50 messages we missed. That's true. Okay, and if we move on to... Well, terms that, likewise, are also a bit trendy right now, but I like to understand concretely how that plays out. If we talk about post-quantum encryption, what are the topics, given that the somewhat well-known messaging apps, so Telegram, WhatsApp, Signal as well, have started migrating to it. For you, is it... Projects as well that you're going to tackle or are you already on them maybe?

**Thomas Baignères** [01:12:38]: Well, we're not there yet in the sense that Olvid is not, at the moment we're speaking, post-quantum. Mathieu, who has more than one string to his bow, I've already said, did his doctoral thesis exactly on these topics. So he knows a hundred times better than me.

**Léna** [01:12:52]: And that was 20 years ago.

**Thomas Baignères** [01:12:53]: It was 20 years ago but in reality, on the scale of what's being done, I wouldn't say things haven't moved much since because they've moved enormously, but these are issues we took into account from the very first line of design. So typically, when we look at the cryptography architecture at the heart of the application, we see that making this transition isn't that difficult. Because in fact, we've known from the start that one day we'll be forced to make this transition. So I'm not saying the transition is easy to do. But we've just known since day one that we're going to do it. Today, for us, it's not a priority one in the sense that we're not going to do it this year. On the other hand, we've said, "I think next year." So, earlier I said, if there were only one thing, it would be the infrastructure part. I think that if there are two, there's this thing which is fundamental.

**Léna** [01:13:41]: And if you had to explain it simply, for the listeners, overall, what does it mean to switch to encryption...

**Thomas Baignères** [01:13:48]: Post-quantum?

**Léna** [01:13:50]: From current encryption to post-quantum encryption.

**Thomas Baignères** [01:13:52]: Current encryption, in detail, there are several layers of encryption, if I may say so. The encryption layer that encrypts the messages, the one above that, it is already post-quantum. But it is on pretty much... Well, among all those who do end-to-end encryption properly, Signal, WhatsApp, there's no problem from that point of view. In fact, what is not post-quantum among these players, again today, I think, and in any case for us, is when we get in touch, there, we use public key cryptography. Which uses algorithms that are easy to break by quantum computers. Quantum computers which, today, don't exist, which might exist one day. We have fabulous startups in France, Alice and Bob, we have crazy companies. I had the chance to meet some of them, to know some people who work there. It seems pretty fabulous. That being said, we're on extremely long timeframes. So, I think, from my point of view in any case, there's no absolute urgency to do it now, urgently. On the other hand, at some point, we still have to do it. And we have in mind to do it next year.

**Léna** [01:14:54]: Okay.

**Thomas Baignères** [01:14:54]: There you go. And just so you know, it's not about replacing. It's about adding and saying, there you go, at some point, we add, we don't make this post-quantum encryption mandatory. If only because people don't update their app at the same time. So there's definitely someone who updates their app right away. He can talk post-quantum, but next to him, the other one doesn't update. And so they definitely have to manage to keep talking to each other. So we can't make it mandatory right away. And after a few months, we say, "Okay, now, boom, it's mandatory for everyone."

**Léna** [01:15:28]: Fascinating. Really, this topic is fascinating. We could talk about it for two more hours. So, we're reaching the end of our conversation. Overall, if you had to recommend someone who would sit in your place and take part in this podcast, who would it be?

**Thomas Baignères** [01:15:46]: Well no, that's not nice. It's not nice because I'm going to get into trouble with so many people because we've met so many wonderful people along the way that choosing one is hell. It's hell. Do I really have to?

**Léna** [01:15:57]: Come on, two, if you want. But overall, we also have to leave room for other guests to mention other people.

**Thomas Baignères** [01:16:05]: Erwann Kérodie, Cybele Angel. Yes. A company... I like them, I really like them because for me already, they've succeeded brilliantly. The guy is very nice, I knew him from before. So Erwann, he's a friend. And I like them because I had the chance to see them at the moment when, basically, they weren't many. It's starting out. And it's one of the only companies I've had the chance to see at so many stages. And they've been through so many things. They're in the United States now. Now, they're in the U.S. So, those are the ones I know best, actually. So, I'll limit myself to that because I don't know any other cyber company as well as that one. And besides, he'll be fantastic to have on the show.

**Léna** [01:16:45]: I'd be delighted to have him on the show. So Erwan, you're truly welcome in this chair — you've been on my list for a while. Great. Listen, Thomas, really, thank you. Thank you for your trust and your availability. So, what I take away from our conversation overall is that there are two components that make a messaging app truly secure: encryption and authentication. So I hope that message got across, that everyone listening will leave with that conviction. That today we have 400,000 users on Olvid. And I wish you exponential growth in the years to come, with markets around the world — especially the United States and Russia — and the geopolitical context should move in that direction. Do you want to conclude or add something? No, but you did it magnificently. I'll let you have the final word. Sounds good. Well, if you're listening to us and you want to understand how cybersecurity is built in Europe, I hope this episode gave you a piece of the answer. We'll keep digging into the rest, one episode at a time. Thank you very much, see you very soon. Well, that's the end of this episode. Thanks for listening this far. If this conversation taught you something, subscribe on all your listening platforms. And if a name came to mind while you were listening — someone who works in security, who's starting their company, or who wants to understand how this market is built — share the episode with them. That's how this podcast will reach the right ears. See you in the next episode. See you very soon.
