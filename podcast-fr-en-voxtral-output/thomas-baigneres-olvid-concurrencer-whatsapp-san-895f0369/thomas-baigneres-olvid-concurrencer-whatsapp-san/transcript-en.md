# Thomas Baignères - Olvid - Concurrencer WhatsApp sans collecter une seule donnée

- Host: Léna
- Guest: Thomas Baignères

**Léna** [00:04]: Hello, my name is Léna. Welcome to my podcast. Here, I give the floor to the leaders and entrepreneurs who are building security. In each episode, I highlight a journey and decode how they navigate this industry. Enjoy the listen! Welcome to In Security We Trust. Here, we welcome those who build security. Today's guest defended a thesis in cryptography at E.P.F.L. in two thousand eight. For seven years, he was a crypto expert in a firm specializing in protocol security proofs. In two thousand nineteen, he founded Olvid with three other co-founders, a messaging app without a directory, without phone numbers, where the server sees nothing. And then, November two thousand twenty-three, a circular from Matignon orders ministers to uninstall WhatsApp, Signal and Telegram and switch to Olvid. The safest in the world, says the government. One hundred thousand users at the time compared to WhatsApp and its billions. A researcher who had to learn to sell. That's what we're going to break down today. Thomas Baignères, welcome.

**Thomas Baignères** [01:04]: Thank you, thank you very much for having me.

**Léna** [01:06]: My pleasure. I'll let you introduce yourself in your own words and perhaps complete my introduction.

**Thomas Baignères** [01:10]: You've already said everything. So yes, I am... Originally, I'm a cryptography researcher, so indeed, PhD at E.P.F.L. I then always stayed in the cryptography field, in the consulting firm. So, the consulting firm is a small startup called CryptoExperts, which still exists by the way, is doing very well, and only hires PhDs in cryptography, where they still do custom cryptography by the way. When certain companies or the State need solutions that don't exist off the shelf, they go to CryptoExperts and CryptoExperts helps them build what works well so they don't get broken in twenty-four hours. Yes, we'll dig into that. Exactly. And by the way, that's where, back when I worked there, the early days of Olvid were born. But we can talk about that, obviously.

**Léna** [01:53]: Great. In today's episode's agenda, so indeed, perhaps go back over your life as a cryptographer, the early days of Olvid obviously, how we approach this market in France which was and still is dominated by foreign solutions. We'll come back to the A.N.S.S.I.'s endorsement of the Olvid solution and overall what you envision for Olvid for the coming years. Does that work for you?

**Thomas Baignères** [02:21]: Perfect.

**Léna** [02:21]: Perfect. Great. Before Olvid existed, you did a PhD in cryptography at E.P.F.L. Overall, what does that consist of and what did you defend your thesis on? In layman's terms, for everyone who isn't a cryptographer.

**Thomas Baignères** [02:41]: So, cryptography is very, very vast. Let it sink in. I think people think, OK, it's going to be for securing communications. And in a way, we went back to the origins of what we think cryptography is by creating Olvid. We went back to the basics of what it does. But it can do so many things. I dealt with a very small piece of what is possible to do with cryptography. My goal... So, how am I going to do this? In cryptography, we're going to do this simply. There are really, let's say, two big sections of cryptography, secret key cryptography and public key cryptography. Even if the terms sound similar, in fact, the mathematics behind them are quite different in public key cryptography. We're going to have a lot of algebra, things of that nature. In secret key cryptography, we're more in the black art. I don't know how to say it. There are kind of cooking recipes that sometimes are provable, sometimes not, which are just linked to the history of different algorithms that have been... proposed, then broken, because cryptography works a lot like that. There are people who create algorithms, who propose them publicly, who say exactly how they should work. And then, there's another category of cryptologists. I say cryptologist, in fact, because I was corrected one day. We could come back to that, but it's a vocabulary detail. But you have to be careful with vocabulary in cryptography. Anyway, when cryptologists arrive... well, I did say cryptographer, right? Yes, but that's what I've always said too. Except that one day, I got scolded by an adorable gentleman from the R.S.S.I., from the old guard of code-breaking, who told me, if you were a cryptographer, you'd be a machine. The cryptologist, that's him. So now, out of respect for this gentleman who taught me something after my thesis, well anyway, closing parenthesis. So it's a game of ping-pong, in fact, between people who propose solutions and people who try to break them. And me, my goal was in a way to break certain algorithms. Notably A.E.S. which I worked on for years, with quite mixed success, since it still exists today, is doing very well, so that wasn't enough. And since I couldn't break it, I told myself, I'm going to try to prove its security, we're going to try to turn to that. And there, on the other hand, there were results that were quite nice, which earned us articles that did very well. I essentially did security proofs, so things that allow quantitative evaluation. Provable. It's yes or no, this algorithm will be breakable. What would it take to succeed in breaking it, to demonstrate that in fact, it takes so much that it's not going to be possible to break it, so it's secure.

**Léna** [05:05]: Okay, because it's not following what you proved in your thesis, there weren't any changes, specifically, in the A.E.S. mechanism?

**Thomas Baignères** [05:15]: No, because it was already standardized, in fact. So, there was no question of making changes. There were two small things I would have liked to exist in it, but it was already too late. But in the world of academic research, we're somehow always twenty years ahead, so we ask ourselves what's the next step. And each, every researcher brings their little grain of salt, and that's what gives magnificent results in the end.

**Léna** [05:36]: Yes, okay, interesting. Once you had your thesis under your belt, you started at CryptoExperts that you mentioned.

**Thomas Baignères** [05:45]: I had a brief stint in Belgium, in between, where I worked for a company called Smals, which basically does all the I.T. for the Belgian State, to put it simply. Lovely people, where I spent a year and a half, something like that. Somewhere along the line, I was the crypto guy on the research team. I basically acted as a bridge between lawyers who, they won't hold it against me, don't understand much about cryptography, and developers who had a lot of trouble communicating with the former. And I bridged the two. I made sure cryptography was implemented according to the rules of the art, in State products. And I acted as intermediary between the two so they could communicate. Another form of cryptography.

**Léna** [06:24]: So that for a year and a half?

**Thomas Baignères** [06:25]: For a year and a half. And at that time, I was contacted by someone named Pascal Pallier, who is a cryptologist, who is very famous in our field, who is as famous as he is nice. An absolutely, absolutely wonderful guy. Now, he's a friend, in fact. And he offered me to join the startup CryptoExperts that he had just created. And to be totally transparent, I signed the contract, I didn't look at the salary. To say how much I wanted to work with the people who made up the company.

**Léna** [06:51]: Often, we join people before joining companies. Okay, so overall, what does cryptography consulting involve? What is it?

**Thomas Baignères** [07:01]: What example can I give you? I can give you concrete examples. I think it's old enough that I won't get in trouble. A concrete example from back then: a company comes to us and says, look, we have large databases of credit card numbers. And we can't leave them in plain text. Today, they are in plain text. That's no longer possible because there are standards and regulations that require us to encrypt them. Except that our databases expect to receive a credit card number, not just any random string of characters, something that looks like a credit card number. And we need to encrypt a credit card number so that the ciphertext, the result, looks like a credit card number. But, they tell us, we made an algorithm, we made something.

**Léna** [07:40]: Is that a bank coming to see what kind of institution we are?

**Thomas Baignères** [07:45]: It could be a bank. That's exactly it. In that specific case, but there were so many. Yes, plenty of use cases. Because cryptography is everywhere, actually. But in this case, it could be more than just a bank. And actually, they give us an Excel file, which is a bad start, that demonstrates their encryption system. So they told us, could you study this thing and tell us if it's secure? So we broke it in 24 hours because you can't just improvise that, it's normal, it's part of the job. I'm not mocking them at all. No, of course, it's a profession. It's just a profession. There were 2 or 3 errors that are known errors. Anyway, so the work was to say, well, there you go, we broke it, we're not going to charge you for that because it was actually quite nice to do because the thing was good. Actually, there were things that were good ideas. But not enough. And so the work was to create an algorithm by the book that meets their needs. Also drawing inspiration from public research, because we weren't inventing everything either, I feel.

**Léna** [08:36]: Yes, that's quite concrete. Okay, so you spent 7 years there?

**Thomas Baignères** [08:41]: Yes, that's right.

**Léna** [08:42]: And is that where you met one of your future partners?

**Thomas Baignères** [08:45]: Well, the future partner, Mathieu Fignès, no, I actually met him at E.P.F.L. at the beginning of our story. And I should have said that right away, because we've done almost our entire... well, not our entire careers together, because he did a PhD, he's a graduate of the École Normale who did his PhD at I.N.R.I.A., who was doing his post-doc at E.P.F.L. For the record, when he joined E.P.F.L., Serge Vaudenay's research lab, who is still, by the way, the professor in charge of the crypto lab at E.P.F.L., they put him in my office. So there were two of us in the office. And he had finished his doctoral thesis, you know. And then he's interested in absolutely everything. That hasn't changed, by the way. And then he looks at me, he says, well, do you want to explain to me what you've been working on for three years? Well yes, very well. So I go to the board, I start explaining to him. He understands absolutely everything in two days. And then I tell myself I had found a prodigy that I would never let go of. That's it, because the guy is absolutely prodigious. And we wrote all the articles we could write afterwards, that I could write afterwards. I have them here. Almost all with him. And actually, we never really left each other. There was just the stint in Belgium, he was in France, he was a professor at I.N.S.T.A., and we found each other at CryptoExperts, because that was... As I said, I couldn't let him go.

**Léna** [09:53]: That's right. And so, at CryptoExperts, how long did you stay? About 7 years.

**Thomas Baignères** [10:00]: And that's where the idea for Olvid was born. Second example of things we could do, we also did studies, so it wasn't necessarily just code or design. There were also questions like, well, is Signal, WhatsApp, is it good? Where do we stand? Because beyond the marketing brochure, can we have an opinion? And so we gave our opinion and we said at the time, how to say, that the security claims and what was going around... What people thought was true or what it wasn't, etc., was quite far, let's say, from the technical reality of the solutions. And since we were extremely ambitious, we said to ourselves, well, in a few breakfast meetings, we should be able to do something better, at least on paper. It took a lot of breakfast meetings, really a lot, it took about two years, to manage to do something that, in the end, seemed to us, well, was, since it became Olvid, much more secure than that solution, we can come back to why later, but also usable, because that's where the difficulty lies, because making something super secure isn't that complicated, but usable by the greatest number, that's hell. It's really complicated, and besides, even for Olvid, the first version, we can't exactly say it was usable by everyone, even if we had that ambition at the time, we did much better afterwards.

**Léna** [11:13]: So there, if you say you took about two years, so we're in 2017.

**Thomas Baignères** [11:18]: Yes, 2017, around 2019.

**Léna** [11:21]: In 2019, officially, from what I read. Were you still just the two of you with Mathieu, or in the meantime, did people join you?

**Thomas Baignères** [11:29]: Well, people joined us in 2019. There you go, Cédric Sylvestre joined us, and Jacques-André Bondy joined us too. Basically, you can't, in my opinion, build a company with two profiles that are still very, very similar. Two crypto PhDs who don't know much about business development, although Mathieu certainly still has things I don't know about, he's so talented. But anyway, there are marketing issues, go-to-market, business plans. There are so many things you can obviously learn to do. But it's much better to surround yourself with people for whom it's their job, who do it well and who avoid pitfalls. So we surrounded ourselves with the best possible people. And we were four in 2019.

**Léna** [12:12]: And did you know each other before, or did you put out a call... Well, we knew each other.

**Thomas Baignères** [12:16]: We knew each other before. I think that, regardless of the field in which you launch your startup, partnering with people you can work with doesn't necessarily have to be friends at first, it will necessarily become so if you manage to get along. Today, we are absolutely friends. But I think it's very important to surround yourself with people who are stronger than you and in whom you have immense trust. Both are fundamental because it's not easy. Honestly, it's not simple. There are inevitably moments of stress. Whether when things are going badly and even when things are going well, because you don't want to miss the boat when things are going well. And in those moments of stress, if you're not with people who are, let's say, wired to perfection, who manage to stay calm in complicated moments, with whom you have trust, where you tell yourself, these are things that need to be done, I know who will do them. Really well. Better than if I did them myself. It's extremely important.

**Léna** [13:07]: Yes, of course. And so, overall, Jacques-André, he's rather... Does he today have that marketing hat that was his background? And same for... Cédric, who is rather on the business side. Is that still the case today?

**Thomas Baignères** [13:24]: It's still the case today. It hasn't changed. Even though there are a lot of things that are decided by the four of us, all the really crucial things are very, very often done by the four of us. But then, in the day-to-day running, each one their own...

**Léna** [13:39]: Yes, of course. And yet, it's you who has the C.E.O. hat today. How did that happen? Because it's true that it's not... How, in any case, for tech profiles to take on the C.E.O. hat, because with everything that represents today, so appearances at trade shows, in the media and so on.

**Thomas Baignères** [14:00]: Well, I don't dislike it. I think that's where it starts. There are times when I wonder if it was really the right choice. Because it can sometimes be burdensome, and it has been at times. So we can come back to that. But in moments, particularly the directive from Mrs. Borne, where there was a chain of events in the press where suddenly we went from a completely confidential figure to almost a public person.

**Léna** [14:28]: You're in the spotlight.

**Thomas Baignères** [14:30]: Absolutely, we stay calm.

**Léna** [14:31]: Well, Olvid at least makes it through.

**Thomas Baignères** [14:34]: And we can take a lot of hits. Social media means that sometimes we can really get hit personally. And we can be, I think, whoever we want when we're not ready. And at the time, I wasn't. It can be difficult to live through. So for me, it's not a period I particularly enjoyed, even though it's probably the one with one of the most important inflection points for the company's upward trajectory. So it's paradoxical. Yes, of course. But that's it, that's the kind of thing I've learned to handle since.

**Léna** [15:01]: Interesting. It's interesting when we take on roles, sometimes despite ourselves, but which can bring a lot to personal development.

**Thomas Baignères** [15:13]: That, I was lucky. And I think we don't have enough companies in France where tech people are at the head of the company. It's a necessary condition, but in France, we very often tend to say that it must definitely not be a tech person because they won't be able to understand marketing, because they won't understand business development. That's completely false. You just have to do what I said earlier, which is to trust people who will come and explain to you that no, we can't just make everything open source and have everything be free because otherwise at some point there will be a revenue problem, or else you have to find the business model that goes with it. But anyway, there is a certain reality that we effectively don't want to hear but that we need to be able to listen to. Yes, of course,

**Léna** [15:50]: And besides, tech people don't live in caves either and also have awareness of the business stakes that can surround a company. And it's true that this dual role is ultimately super interesting.

**Thomas Baignères** [16:05]: And then, it has an advantage, which is that when we speak, most of the time, in any case, as much as possible, we know what we're talking about.

**Léna** [16:11]: Of course.

**Thomas Baignères** [16:12]: And we know that at least we can't be called out on fundamental elements. And on the whole connection between marketing and tech, I think it's fundamental that when we say something, it should be backed by a technology that is in absolute coherence with the marketing message. Always. It's a matter of transparency and honesty. And in what we do in particular, I think it's crucial. We make a consumer messaging app, in a way. The security claims must be clear. We must explain them in the simplest possible way, without being simplistic, without lying. For that, it's good to really understand the fundamentals to be able to answer all the questions they can ask me about it, for example. I hope.

**Léna** [16:57]: I think that should be fine. But yes, and you've adapted your speech a lot over the years, because depending on who you have in front of you, if you have another cryptologist, for example, in front of you, versus someone like mainstream media, if I may say so, you're able to go into a hyper-precise level of detail.

**Thomas Baignères** [17:17]: I don't know if I'm capable of it, but in any case, yes. I'm more capable of it now than in 2019, when I was doing my pitches. Sometimes, I was doing public pitches back then, because we were in accelerators. We were at Agoranoff and they had us do pitches. We went to Banque Postale, which had us do I don't know how many dozens of pitches. And the pitches back then always ended a bit the same way, where people would come see me saying 'It was great, thank you, I learned a lot.' So I didn't quite get it. But you seem really strong. Well, that's not enough, we'll have to do better than that. So we did work on it.

**Léna** [17:46]: You worked on your presentation.

**Thomas Baignères** [17:48]: Indeed, the speech. Actually, it's different today depending on who it's addressed to. And if it's a cryptologist, I send Mathieu. That's it. The overly technical stuff, now, I leave it to the C.T.O.

**Léna** [17:59]: Okay. Olvid, is it an anagram of video?

**Thomas Baignères** [18:03]: No, it's the same root as Olvidal in Spanish. So it's the right to be forgotten. The idea is that when something is published on the Internet, and me, I always think, when I say that, of social media, where our children post photos, messages, all sorts of things, who make the same mistakes as the ones I could have made back then, except that I had incredible luck, which was that none of that existed. Which means that all the mistakes I could have made, apart from me, I think everyone has forgotten them. And that's good, it's very good. The right to be forgotten is fundamental to have the right to exist, to express oneself at a time in life, especially that time when we need to find our footing. And finding one's footing necessarily means making mistakes. And I shudder at the thought that these mistakes they make today will come back to hit them in the face in 10 years when they're looking for a job because the Internet has a monumental memory. And this right to be forgotten only exists in one way, which is that... The only way to guarantee it on the Internet is to not give out data. That's the only way. Because asking companies like Meta, could you delete my account? I'm not saying they don't do the work conscientiously, but really, at what point do we have absolute, scientific, technical certainty that things have been done? A backup somewhere that could resurface, or people who copied the photo, regardless of Meta's good or bad will. I take Meta as an example because it's better known than all that, but it's a bit...

**Léna** [19:30]: Yes, how complicated it is also to communicate with those platforms, also as a citizen, and to go through the whole process, to ask them to forget certain information, certain data. It's very discouraging. Okay, so indeed, I had in mind that it was rather the anagram of video, but I also wondered, since there isn't necessarily video, at least in the first versions, what it corresponded to. So okay, it starts in 2019, so between 2017 and 2019, broadly speaking, it was a bit the beginnings of development. How did you get to a first version?

**Thomas Baignères** [20:11]: Well, it took... Before 2017, it was essentially R and D. It was time spent at the whiteboard, security proofs. Work that really closely resembled what we were doing at the time. We were crypto researchers. When I say at the time, we were researchers, that was during our PhD theses, where really... We spent our days doing research. The work time we devoted to what would become Olvid looked like that. Then there were two years, from the moment we had a kind of demonstrator that was coded in Python, absolutely any which way, command line, we said 'Okay, we have something here, we're leaving CryptoExperts and we're going to spend two years coding the first clients.' iOS, so for Apple, Android. And that, we started from scratch. We start from zero lines of code and we redo the entire tech stack, so network, encryption, even the interfaces. I learned to code interfaces. We absolutely did everything with Mathieu. He did the entire Android part. Plus the server part. Me, I took care of the iOS part. So, that made, back then, when we released the first versions, I don't remember anymore, on the order of 150,000 lines of code, something like that. Each version.

**Léna** [21:23]: And the starting observation was that, overall, end-to-end encryption with the existing players on the market, so WhatsApp, Signal, didn't hold up?

**Thomas Baignères** [21:33]: So, security is actually two things. In the marketing message, surprisingly, everyone talks about end-to-end encryption. And it's paradoxical because when we talk about encryption, we're already talking about something technical. In reality, if we step back a bit and if we didn't talk about encryption—if it hadn't been popularized by WhatsApp or Signal's marketing—we wouldn't be talking about encryption, which is really something very technical in cryptography. We'd probably talk about private conversation instead. Actually, what people imagine when they think of a private conversation is: we go into a room that maybe looks like this one, we might remove the microphones, and we talk. And no one can listen. So we know who we're talking to. And we know no one else is listening. Those are the two things I just mentioned. Knowing who we're talking to is the authenticity of the person we're talking to. And knowing there's no microphone—bad example, but no one else can listen. So those are two aspects: authenticity and confidentiality. Those are the two things that make up security. Confidentiality is encryption. And everyone talks about that. WhatsApp talks about it, Signal talks about it, everyone talks about it, and that's end-to-end. We can come back to what that means later. Basically, there's no server somewhere playing a role in the cryptography. However, authentication—knowing who we're talking to—on Signal, on WhatsApp, on many messaging apps that do end-to-end encryption, authentication is not end-to-end at all. What does that mean concretely? When we get in touch with someone on WhatsApp or Signal, we go in via a phone number. Our app contacts a centralized directory of the solution that gives us the keys—the recipient's public keys. And we hope this public key of the recipient is really the recipient's public key and not another public key whose private key is known by a third party. And actually, there are all kinds of attacks based on this simple idea that ultimately there's an intermediary—this directory I mentioned—that itself depends on other intermediaries, like the S.M.S. network. Anyway, there are all kinds of intermediaries that mean authentication is not end-to-end. And suddenly we find ourselves in a model where, actually, we're not quite sure who we're talking to. Technologically, we don't know—except by trusting the third party, the directory. So we're not quite sure who we're talking to. However, we know it's super encrypted to that person. It makes no sense. Actually, authentication is an absolute prerequisite to confidentiality. What we did is say: the idea should be to protect against the entire network, including our own server infrastructure or any server infrastructure. And we must be able to tell people: if you use this solution and follow the process in the app, scientifically, we can prove to you that when you have a message from Alice, you have the cryptographic guarantee that Alice sent it and that no one other than her and you can read it. It's as simple as that.

**Léna** [24:22]: If we really use a big picture so all the listeners can understand—let's imagine we have a safe with information inside. Tell me if I've got the picture, because I use imagery a lot. We have a safe with our information inside, our message. There, we're sure what's in the safe is secure since it's double-locked. There are keys everywhere and codes. But the courier who's going to take this safe to my recipient—we're not sure he'll deliver it to the right recipient, actually.

**Thomas Baignères** [24:53]: Which wouldn't be a problem, because with the safe, the question is: who has the code? Who can open it? If it's the recipient, there's no problem. Actually, the problem is before that. In all the demonstrations, they start exactly like the ones you just gave. We say, we have a safe, but the question is: where did it come from?

**Léna** [25:07]: Who? You gave me this safe?

**Thomas Baignères** [25:09]: And what you need is the safe.

**Léna** [25:10]: Buy a safe.

**Thomas Baignères** [25:11]: You bought it. If you bought it—meaning you're the one who knows the code—your recipient won't be able to open it. In reality, it works the other way around. It's your recipient who buys a safe, and what he wants is to give it to you so you can put inside whatever you want to send him.

**Léna** [25:23]: Okay.

**Thomas Baignères** [25:24]: So your recipient is going to have the safe delivered. And there you have your courier saying, here, here's the safe, I promise it's the right one, that it's really the one sent to you. That's exactly where the problem is. Because if he gives you a safe whose code he knows, you put your information in, you lock it, and you have no way of knowing who can open it. That's exactly the problem. What we do is give people the ability to make sure the safes they have actually come from the person they have in mind.

**Léna** [25:52]: Okay, that's clear. So the approach at Olvid, overall, is to have a solution without a directory.

**Thomas Baignères** [26:00]: That's exactly it. Because as soon as there's a directory, what's it for? It's precisely to distribute the safes. And then there's a virtuous circle: removing the directory means we no longer need to ask for personal data. Why do solutions like Signal and WhatsApp ask for it? Because when you want to get in touch with someone, at some point you have to say who. So you need an identifier that already exists. To be able to tell the directory: I'd like the safe for this phone number. So in a standard scenario where everything goes well, Signal or WhatsApp will do their job and give the right safe. But for that, you have to be able to say: when you want to contact me on one of these solutions, I'd like the safe of Thomas that corresponds to this zero six.

**Léna** [26:41]: Okay. Got it.

**Thomas Baignères** [26:42]: So there isn't that.

**Léna** [26:43]: There isn't that. And overall, that was the structuring point at the start. That's your approach and you built everything around it. Okay. Is there no other messaging app in the world that works on this principle, or just not the big ones?

**Thomas Baignères** [27:02]: Well, not the big ones. There's bound to be one somewhere. Because messaging apps, from the beginning of time until today, we've seen some arrive and others disappear. There are always some and I don't even claim to know them all. Because there are really a lot of them. Sometimes they're used in an extremely marginal way because it's complicated. I couldn't claim that none exist. There's a relatively recent messaging app called SimpleX Chat. Nothing to do with our friend Elon's social network. Yes. Well, friend. Anyway, which has a similar functioning, but which doesn't force—if I read their protocol correctly—real authentication of the famous boxes or famous safes you were talking about earlier. That is, we do have a safe that didn't go through a third party, at least not through a centralized directory. But we don't have a cryptographic guarantee that it actually comes from the right person. But they are on a similar model nevertheless. They give the possibility to do what we do, but they don't force it. We did what was needed so that, roughly speaking, when you've gone through the process or processes—because we have several for getting in touch on Olvid—you have a systematic guarantee. Of authenticity and confidentiality, mathematical guarantee, or rather cryptographic. That, to my knowledge, at another level, there isn't another one.

**Léna** [28:24]: Okay. And that's clear. When you started out, roughly between 2017 and 2019, you started without raising funds. How did you finance the very beginning of the project?

**Thomas Baignères** [28:40]: I think I sold my car. Actually, I don't think so. What I did, well, there's an ecosystem in France that allows startups to get started, to launch. In France, I think there's really everything you need. So first of all, we were incredibly lucky to be incubated at Agora 9, which is an incubator in Paris that has incubated a huge number of deep tech startups to help them essentially move from a stage where... You're a researcher, you have an amazing technology, you tell yourself it's bound to interest someone, which is very naive, but which is quite natural actually as an approach. And how you move from that to a commercial company that has a product that interests people. And they do absolutely exceptional work. But few startups manage to get into that because you already need to have real deep tech. Most of the time, it's universities that have, through a professor, developed a technology over years. And suddenly, it can turn into a product. They have an idea. And we come from a private company. So it's rarer, actually, to get into that kind of environment. But our background and a number of good stories we could tell meant that we were able to get in.

**Léna** [29:53]: What do they provide to people who arrive with this technology?

**Thomas Baignères** [29:57]: It's important because working from home doesn't work. You need to see each other, arrive in the morning at eight, leave on time, and be able to talk to each other to be as efficient as possible. And advice. People who mentor you, who help you ask the right questions, tell you about everything you don't know, that you don't know. Right. It sounds silly to say, but there's a considerable list of things that are very important to ask yourself right from the start. Making a shareholders' agreement that holds up.

**Léna** [30:27]: All the legal, tax, and accounting questions.

**Thomas Baignères** [30:31]: At least so that all the boxes are checked so that we don't find ourselves in a catastrophic situation five to six years later. We really start by putting things in the right direction right away with people for whom it's their job and who are also very nice. They come talk to you over coffee when things aren't going well too.

**Léna** [30:46]: Is it also an incubator that allows you to connect with people in your ecosystem, or are they really focused on creating founders, regardless of the industry?

**Thomas Baignères** [30:56]: Regardless of the industry. They are very deep tech. We were lucky. It's lucky, but we were already old. We had experience. We already knew the people. The cryptography world is a world we already knew very well. And then afterwards, we got to know the cybersecurity world by doing trade shows, by making the product known.

**Léna** [31:19]: Okay. So, if we now go a bit deeper into what Olvid does technically, you've explained well the difference between the two big building blocks, encryption and authentication, which are both equally important and necessary. What was the market like in 2019 to 2020, specifically for messaging, when you launched?

**Thomas Baignères** [31:48]: Well, we made a lot of people laugh. We really made a lot of people laugh. We have an experience like that. I think it was the first trade show we did with Cédric. So I had bought myself my little suit, my little shoes, you know. And then we go to the International Cybersecurity Forum in Lille. The F.I.C. The famous F.I.C. And there, I don't remember what year it was. I think it was 2019. And we don't have a booth. We just go there to make ourselves known. He teaches me that yes, we can just go up to people and tell them, look, hello, we're almost forty years old and we're going to launch a big messaging app to compete with WhatsApp. You should have seen the faces of the people we talked to. If they weren't dying of laughter, they were at least amused. We don't know how to say things. They really made fun of us. And in a way, they were right. It made no sense.

**Léna** [32:38]: The bet, actually, is not... Well, it's ambitious, but it's not completely out of the blue either.

**Thomas Baignères** [32:45]: The thing is, we arrive saying, and what will make the difference is security. And at that time, and it's much less true today, but at that time, we were told, nobody cares. Nobody cares. Because even if what you're saying is true, because at the time, besides, they had no guarantee that we weren't just charlatans, that we weren't making things up. I mean, it was complicated. Even if it were true, getting it understood, but it takes years. So they were right about that, it takes a long time. But it matters because when security really brings something beautiful, when I do the pitch to the general public, I talk less about encryption, I talk more about... No personal data. That is to say that for the first time, you have a private messaging app, if you don't like it, you uninstall it, no need to contact us to delete your account, nothing remains. You have absolute freedom. When you talk about freedom, suddenly it works better too. Because it's true. In fact, what we did is that. It's giving freedom back to the user and respecting them. All these things mean that, somewhere along the line, a marketing narrative was created a bit later, but which meant that we were heard at different levels, both by technical experts who said to themselves 'but there's really something here, actually, they're right, they've created something'. And even at a more mainstream level, people who said to themselves 'but this is exactly what I need, it's free, really free, there's no personal data that...' For once, you are not the product. And suddenly, I can't be contacted by just anyone, something that happens all the time on other messaging apps. I can install this on my kids' phones, who got a phone way too early, but we all know, all parents, I have three kids, it's super hard to fight against this kind of social pressure that makes us know we gave them a phone too early, but too many of us gave in. I'm the first one. At least, we can put in their hands an app that protects them. All these things mean that... Gradually, we build a product that really serves the end user and that we can explain as simply as possible.

**Léna** [34:35]: We'll come back to that right after, your free model, your freemium model and the models more dedicated to businesses. But just if we finish on Olvid's tech, overall, data still goes through servers, but the servers don't keep anything.

**Thomas Baignères** [34:53]: Well, they don't keep anything, but I can say that, but you might not believe me.

**Léna** [34:57]: Yes, how do you prove it?

**Thomas Baignères** [34:59]: How to prove it? And in a way, from the moment we outsource the servers to a data center we don't control, I take on faith those who tell me that the data is deleted. So actually, again, to be consistent with what I was saying earlier, So yes, the code that we created on the server, which is open source by the way, but we could come back to that too, the interest of open source for a server, but yes, we did what was necessary for it to be deleted, if only because it costs us less not to keep data that serves no purpose, so it's also natural, but that's not it. What protects the user. What protects the user is cryptography. And cryptography, it runs, if I may say so, where? In their device and the recipient's device. That is to say that in the security model, as we call it in cryptographer jargon, we consider, at the moment we are talking to each other, that our server is hacked. That is to say that we consider it an adversary. We don't trust it, like not at all.

**Léna** [35:51]: Yes, that's the basic assumption.

**Thomas Baignères** [35:52]: That's the basic assumption. In fact, it's exactly, when you connect to a website, so we forget the split second, when you connect to a website to make a purchase, in reality, between your computer or your phone... Exactly, we stay calm.

**Léna** [36:01]: No, but Olvid, in any case, gets by...

**Thomas Baignères** [36:02]: And the server in question, there are all sorts of things. And we can take... There's a network with routers that are, somewhere, mini-computers. Social networks mean that sometimes, we can really get hit hard personally. We absolutely don't ask what nationality they are, where they're located, etc. And you can be, I think, whoever you want when you're not ready. Just because, in fact, the route that the different packets take to reach the site can vary from one second to the next. And at the time, I wasn't. That can be hard to live with. So, for me, it's not a period I particularly enjoyed, even though it's probably the one with one of the most important upward inflection points for the company. Anyway, we don't ask ourselves that question. Why? Because we have cryptographic protocols like TLS. So, it's paradoxical. Which allow us to make sure we know who we're talking to. Yes, of course. But that's the kind of thing I've learned to handle since then. And we did exactly the same thing, but between two people.

**Léna** [36:31]: Interesting.

**Thomas Baignères** [36:32]: So, it's not one person and a server, it's one person and another.

**Léna** [36:33]: It's interesting when we take on roles, sometimes unwillingly, but which can actually contribute a lot to personal growth.

**Thomas Baignères** [36:34]: We did exactly that. So, in fact, it's not a new idea, in a way. The protocols are, because protocols between clients and servers already existed, but between two people, it was a different ball game. That, I was lucky. And I think we don't have enough companies in France where tech people are at the head of the company. But it's the same idea, actually.

**Léna** [36:49]: Actually, since you're handing me that opening, what's the benefit of an open source server in the context of Olvid, and even more broadly for you?

**Léna** [36:58]: If we stick to the technical side a bit.

**Thomas Baignères** [36:59]: If I were... That's completely wrong. Honestly, if I only had three seconds to answer, I think it's worthless. You just have to do what I said earlier, which is to trust people who will come and explain to you that no, you can't just paint everything open source and have everything be free, because otherwise, at some point, there will be a revenue problem, or else you have to find the business model that goes with it.

**Léna** [37:05]: You have more time.

**Thomas Baignères** [37:07]: Yes, I'll take more, but if I only had three, I'd say they're worthless. It has no interest whatsoever. Well, it has one, because it's always interesting to release code as open source. But anyway, there's a certain reality that we don't necessarily want to hear, but that we need to be able to listen to. But we're not talking about security. We can say, let's imagine someone else wants to ask, OK, how did they do this or that, because they themselves want...

**Léna** [37:19]: Yes, of course. And besides, tech people don't live in caves either and are also aware of the business issues surrounding a company.

**Thomas Baignères** [37:21]: We want to share code. When we're proud of it and it has worked, that it has been able to scale, it's always interesting to say, look how we did it so that the next person doesn't mess up and has the ability to do something on their own.

**Léna** [37:30]: And it's true that this dual role is ultimately really interesting.

**Thomas Baignères** [37:35]: And it has an advantage: when we speak, most of the time, as much as possible, we know what we're talking about. For those reasons, I think it's interesting. But then, in terms of security, what guarantees that the code we released as open source is actually the one running?

**Léna** [37:41]: Of course.

**Thomas Baignères** [37:42]: And we know that at least we won't be called out on fundamental elements. Nothing. That's it. And I can't prove it. And on the whole, the interplay between marketing and tech, I think it's fundamental that when we say something, if I could, I would do it. There's no problem. Because we have no... It's in our interest, actually, since that's our trademark, to say, look, we can prove that things are true, etc., that it be supported by a technology that is in absolute coherence with the marketing message. What proves that on a server, the code that was published is really the one running? That's it, we have, for example, this discussion, I see, extremely recent on... Always. Well, because it will be recent at the time we broadcast... It's a question of transparency and honesty. And in what we do in particular, I think it's crucial. From podcasts, but on Twitter, where apparently, our friend Elon, whom we'll cite at least twice, promised he would publish the source code for how the tweets, as he calls them, are selected. We make a mass-market messaging app, in a way. Security claims must be clear. We have to explain them in the simplest possible way, without being simplistic, without lying. What says that's what's running? For that, it's good to really understand the fundamentals to be able to answer all the questions they can ask me about it, for example. And I don't think he solved the problem. He solved lots of problems. He created lots of others too. But anyway, we still have that problem and that's why we released it so late. I hope.

**Thomas Baignères** [38:31]: Our server code has only been open source for a very short time. That's one of the reasons. It's that we said, we were convinced we would manage to make everyone understand. That we don't care about that code actually. For security, we don't care. That's not the point. Well, we didn't succeed very well.

**Léna** [38:44]: you're capable of going into a hyper-precise level of detail.

**Thomas Baignères** [38:46]: Also because I think we have a lot of detractors who are in very bad faith, to be honest, who assassinate us on social media regularly. I don't know if I'm capable of it, but in any case, yes. I'm more capable of it now than in 2019, when I was doing my pitches. You just have to look every time we make a post, of any nature whatsoever, to say anything at all. Sometimes, I was doing public pitches back then, because we were in accelerators. There's always someone to say, so, your servers that are at AWS, and I know he's going to ask me the question, how does that work? We were at Agoranoff and they had us do pitches. Banque Postale who had us do I don't know how many dozens of pitches. And the pitches back then always ended a bit the same way, where people would come see me saying it was great, thank you, I learned a lot. It's great. They don't read anything. They have something in mind and they come back to it, they hammer the point. So I didn't quite get everything. But you seem super strong.

**Léna** [39:10]: Detractors, are they individuals or do you think there are companies behind them?

**Thomas Baignères** [39:12]: Well, that's not enough, we'll have to do better than that. So we did indeed work on it.

**Léna** [39:16]: You worked on the messaging.

**Thomas Baignères** [39:17]: I don't think about it much. Indeed, the pitch. I just notice every time, I find it a bit disheartening. But actually, it's different today depending on who is addressing us. I tell myself, but what's the point? There's still something, it's another piece of advice I give. And if it's a cryptographer, I send Mathieu. That's it. After that, I don't know if he's good to follow, but it's in any case the one we apply. The too technical stuff now. I do the CTO. We don't care. I think the best way to succeed is not to go destroy your opponent, it's to make a product that works, that people are happy to use.

**Léna** [39:29]: Ok. Olvid, is that an anagram of 'video'?

**Thomas Baignères** [39:33]: No, it's the same root as Olvid, in Spanish. So it's the right to be forgotten. And it's already complicated enough as it is, without being constantly obsessed by what others are doing. The idea is that when something is published on the Internet, and I always think, when I say that, of social networks, where our children post photos, messages, all sorts of things,

**Léna** [39:43]: It takes too much energy. And in fact, you're going to focus on one or two detractors when you have users who are fundamentally very happy with your solution.

**Léna** [39:56]: And it's them you should focus on, not the detractors, who surely have never seen it and never used it.

**Thomas Baignères** [39:57]: Which means that all the stupid things I may have done, apart from me, I think everyone has forgotten them.

**Léna** [40:01]: So, yes.

**Thomas Baignères** [40:02]: And that's good, that's very good.

**Léna** [40:03]: Yes, now that we're opening the A.W.S. parenthesis.

**Léna** [40:06]: I shot myself in the foot. No, but I did my homework because I know that recently, you are in the process of migrating to sovereign cloud.

**Thomas Baignères** [40:12]: To find one's footing. And finding one's footing necessarily means making mistakes.

**Léna** [40:14]: Yes, it's Clever Cloud in particular. Clever Cloud in particular.

**Léna** [40:18]: But historically, when... In twenty twenty-three, indeed, Élysée Bitborn issues a directive that orders the ministers and basically all of Matignon to move to the void.

**Thomas Baignères** [40:26]: And this right to be forgotten only exists in one way, which is that...

**Léna** [40:30]: Obviously, some dig and realize that you are hosted at A.W.S. and there is also a shareholder who is Luxembourgish, which is not necessarily incompatible.

**Léna** [40:41]: Yes, well, there you go.

**Thomas Baignères** [40:42]: Sorry, Switzerland is a wonderful country, I'm half Swiss. I recommend it to everyone who thinks it's far away. It's Europe anyway.

**Léna** [40:49]: So in itself, it doesn't shock me when you build a product in France, that you rely on neighboring countries, obviously, and even on European Union countries.

**Léna** [41:00]: Yes, how complicated it is also to communicate with those platforms, also as a citizen, and to go through the whole process, to ask them to forget certain information, certain data. But so yes, you generally get... A bit massacred on this topic. How did you react at the time? Did it influence, precisely, the fact that today you are at Clever Cloud? It's very deterrent.

**Thomas Baignères** [41:15]: Well, it didn't influence it, because it was a long time ago, in a way.

**Léna** [41:16]: Admittedly, we don't want to hear it, but you have to be able to listen.

**Thomas Baignères** [41:17]: Well, in startup time, it was a very long time ago, actually.

**Léna** [41:19]: Yes, of course. And besides, tech people don't live in caves either and also have awareness of the business issues that can surround a company.

**Thomas Baignères** [41:22]: So, it didn't really influence it, in fact, because the... Well, first of all, we knew we were at A.W.S. What I found dishonest at the time was that journalists had said 'we discovered that they are at A.W.S.'

**Léna** [41:30]: And it's true that this dual role is ultimately super interesting.

**Léna** [41:35]: Yes, you didn't hide it.

**Thomas Baignères** [41:36]: We never hid it, we were always transparent about it. So the 'we discovered they are at A.W.S.' thing, well if discovering...

**Léna** [41:41]: Of course.

**Thomas Baignères** [41:42]: And we know that at least we can't be called out on fundamental elements. To discover, you just have to go to, roughly, the homepage of the site. The homepage, I'm exaggerating a little, but it's the second page of the site. And on the whole part, the articulation between marketing and tech, I think it's fundamental that when we say something, well, the word discover has it easy. So that, I found that despicable. Yes, it's dishonest. It's dishonest because it suggests that we also tried to hide things. that it be supported by a technology that is in absolute coherence with the marketing message. Which was not explicitly said, but honestly, if you read between the lines, that's what you understand. Well, anyway. Always. And then, above all, it's really within everyone's reach to know where the servers are. It's a matter of transparency and honesty. And in what we do in particular, I think it's crucial. There's really no need to have a cyber background to be able to see it. We make a mass-market messaging app, so to speak. And again, the technical argument was always the same. Security claims must be clear. We must explain them in the simplest possible way, without being simplistic, without being a liar. So, in a way, what we did, what we do in these cases, is to say, OK, very well, we let the wave pass a little bit, we let forty-eight hours of massacre pass, and then we said, we're going to respond. For that, it's good to really understand the fundamentals to be able to answer all the questions they can ask me about it, for example. So, we took all the questions we saw on the networks, we compiled them, we said, OK, one by one, we're going to answer point by point. I hope.

**Thomas Baignères** [42:31]: By saying, here are the answers, they will suit you or they won't. That's what we're able to tell you about these things. And it worked rather well, in fact. Because in any case, in forty-eight hours, I don't have percentages to give because we didn't have the means to measure the thing, but it really...

**Léna** [42:44]: you are able to go into a hyper precise level of detail.

**Thomas Baignères** [42:47]: I don't know if I'm capable of that, but in any case, yes. Fell back down very quickly.

**Léna** [42:49]: Yes, of course.

**Thomas Baignères** [42:50]: I'm more capable of it now than in twenty nineteen, when I was doing my pitches. Afterwards, there are things that, regularly, I talked about the servers at A.W.S., that, we continue to bring up at every opportunity. Sometimes, I was doing public pitches at the time, because we were in accelerators. And that, I think those are interests that are very certainly divergent from ours, who have fun always bringing these things back up. We were at Agoranoff and they had us do pitches. We went to Banque Postale who had us do I don't know how many dozens of pitches. I think the impact is quite low. And the pitches ended at the time a bit always in the same way, where people would come see me saying 'it was great, thank you, I learned a lot of things'. I recommend to these people to... Save time and work on their own solutions. So, I didn't quite get it.

**Léna** [43:09]: But historically, what motivated this tech choice?

**Thomas Baignères** [43:10]: But you seem super strong. Well, that's not enough, you'll have to do better than that.

**Léna** [43:13]: And it turns out, you didn't even ask yourself the question because you had to...

**Thomas Baignères** [43:14]: So, we did indeed work.

**Léna** [43:15]: We did ask ourselves the question. You worked on the pitch.

**Thomas Baignères** [43:17]: We did ask ourselves the question. In fact, you really have to go back to the beginning of time. Indeed, the pitch. But in fact, it's different today depending on the people you're addressing. And if it's a cryptographer, I send Mathieu. When we started coding the server part, we were in twenty seventeen. It's over. Too technical stuff now. I'm doing the C.T.O. Honestly, at that time, and I say at that time, otherwise I'll get massacred, no European cloud is in terms of cloud, so the software layer on top of the hardware layer, is not at the level of A.W.S.

**Léna** [43:29]: Okay. Olvid, is it an anagram of video?

**Thomas Baignères** [43:33]: No, it's the same root as Olvidal in Spanish. So it's the right to be forgotten. The idea is that when something is published on the Internet, and I always think, when I say that, of social networks, where our children post photos, messages, all sorts of things, In fact, there is not one player in the world who is at the level of A.W.S. at that time. Not one. Period.

**Léna** [43:44]: That makes sense.

**Thomas Baignères** [43:45]: And we say, security is guaranteed by our cryptography. Availability is guaranteed by the best in the world, who make the same mistakes somewhere that I was able to make back then, except that I had incredible luck: none of this existed. That's it. At that time, we don't know how things will turn out. But in any case, we know one thing: a solution that doesn't arrive... Which means that all the mistakes I could have made, apart from me, I think everyone has forgotten them. You send a message, it doesn't arrive on the other side, you're dead. Regardless of quality, encryption, all of that. And that's good, that's very good. The right to be forgotten is fundamental to having the right to exist, to express oneself at a time of life, especially that time, where we need it. People say, yes, but my message never arrived. You get uninstalled immediately. And if it doesn't arrive within three hundred milliseconds, roughly, we uninstall you almost as quickly. To find one's footing. So, you just need something that works. And finding one's footing necessarily means making mistakes. So, at the beginning, we say, we need a cloud layer that allows us to have as little code as possible to do for the server part. And I shudder at the thought that these mistakes they're making today will come back to haunt them in ten years when they're looking for a job, because the Internet has a monumental memory. Who will be able to scale alone. And when I say alone, really alone, I have an example to give. And this right to be forgotten only exists in one way, which is that... And that's it, and there is still, we'll give credit where it's due to Mathieu, a developer who, in addition to the Android version, the Android client, has to code and maintain the entire server infrastructure. The only way to guarantee that on the Internet is to not give data. That's the only way. Because asking companies like Meta, could you delete my account? We're two. And at some point, we have to simplify life as much as possible. I'm not saying they don't do the work conscientiously, but really, at what point do we have absolute, scientific, technical certainty that things have been done?

**Léna** [44:41]: Yes, outsourcing, of course. The justification, in any case, makes sense. And so, in twenty seventeen, meanwhile, the European ecosystem developed a bit in terms of cloud.

**Thomas Baignères** [44:50]: A backup somewhere that could resurface, or people who have copied the photo, regardless of Meta's goodwill or ill will.

**Léna** [44:58]: You didn't migrate gradually.

**Thomas Baignères** [44:58]: I take Meta as an example because it's better known than all that, but it's a type that will help it.

**Thomas Baignères** [45:00]: So, we didn't do it completely. And in fact, we're going to do better than that. Because one of the reasons that pushes us today to... Well, it's not today, actually.

**Léna** [45:07]: How did you react at the time?

**Thomas Baignères** [45:08]: These are not things we've been preparing for a year and a half, two years.

**Léna** [45:10]: Did that have an impact, specifically, the fact that today you're with Clever Cloud?

**Thomas Baignères** [45:12]: We said we were doing the work, that we were going to contact...

**Léna** [45:13]: That's very off-putting.

**Thomas Baignères** [45:15]: So, it didn't have an impact, because it was a long time ago, somewhere. Anyway, people who know how to do it, and Clever Cloud.

**Thomas Baignères** [45:17]: Well, in startup time, it was a very long time ago, actually. I always say Clever, Clever is for Clever Cloud. These people know how to do it. They know how to do things that we don't know how to do or don't want to do anyway, because it's a job in itself to be able to build this hyper-resilient, hyper-stable cloud layer, which allows us to say, OK, we're fine. So, it didn't really influence it, actually, because... So first of all, we knew we were at A.W.S. What I found dishonest at the time was that journalists had said, 'We discovered they're at A.W.S.'

**Léna** [45:29]: So, okay. It starts in twenty nineteen.

**Thomas Baignères** [45:32]: If there's part of our infrastructure with them, it will work.

**Léna** [45:32]: So, between twenty seventeen and twenty nineteen, overall, it was kind of the beginnings of development.

**Thomas Baignères** [45:33]: It was written in seven different places on our website. So, they know how to do that.

**Léna** [45:35]: Yes, you didn't hide it.

**Thomas Baignères** [45:36]: We never hid it, we've always been transparent about it. So, we've known each other for a while, we've been working together for a while.

**Léna** [45:38]: How did you get to a first version?

**Thomas Baignères** [45:38]: So the whole 'We discovered they're on A.W.S.' thing—well, to discover it, you just need to go to, basically, the website's homepage. So, it wasn't about saying, in the end, we'll take everything on A.W.S. and move it all to Clever Cloud. Before twenty seventeen, it was essentially R and D. The homepage—I'm exaggerating a bit—but it's the second page of the site. Why don't we do that? It's time spent at the whiteboard, security proofs. Because we want to do better than that. Actually, if you think about it, A.W.S. is sovereign from the Americans' point of view. Well, the word 'discover' is convenient. Work that really closely resembles what we were doing back then. So I found that pathetic. Yes, it's dishonest. And we have lots of users in the United States, for example. We were crypto researchers. It's dishonest because it implies that we also tried to hide things. When I say back then, we were researchers, that was during our PhD research, where really it was... Actually, we have to do better than that. What wasn't explicitly said, but honestly, if you read between the lines, that's what you understand. We should say that rather than having a centralization of where messages transit, we need to be able to do multi-server. We spent our days doing research. The work time we devoted to what would become Olvid looked like that. Anyway. And above all, it's really within everyone's reach to know where the servers are. So, actually, having a multi-cloud infrastructure, as we call it internally. You really don't need to have done extensive cybersecurity studies to be able to see that. Then there were two years, from the moment we had a kind of demonstrator that was coded in Python, absolutely any which way, command line, we said 'Okay, we have something here, we're leaving CryptoExperts and we're going to spend two years coding the first clients.' You see the idea is to say, there are some in the U.S., there are some in Asia, there are some in Europe. And again, the technical argument was always the same. And you change cloud provider? So, in a way, what we did, what we do in those cases, is to say, OK, very well, we let the wave pass a little bit, we let forty-eight hours of massacre pass, and then we said, we're going to respond. Possibly, it will be A.W.S., maybe with a cloud layer, Clever Cloud on A.W.S., for our American friends. In Europe, obviously, we're going to move to sovereign infrastructure in the European sense of the term. iOS, so for Apple, Android. So, we took all the questions we saw on social media, we compiled them, we said, OK, one by one, we're going to answer point by point. And we started from scratch. The idea, actually, is to say, if at some point we have guys like our friend Donald Trump, we only have friends, that's great, trips up, for example, on A.W.S. and says, I'm going to shut down Olvid's infrastructure and we'd say, it's not a big deal, your American friends, we start from zero lines of code and we redo the entire tech stack, so network, encryption, even the interfaces. Saying, here, the answers will suit you or they won't. That's what we're able to tell you about these things. I learned to code interfaces. And it worked out pretty well, actually. We did absolutely everything with Mathieu. He did the entire Android part. Because in any case, in forty-eight hours, I don't have percentages to give because we didn't have the means to measure it, but it's really... no more access to Olvid, it works less well. Plus the server part. Yes, but it doesn't impact all clients. But it doesn't impact European users. I took care of the iOS part. And finally, ideally, I don't know if we'll get there, but ideally, it would be to allow each user to say, I have the choice, I want to use Olvid with the infrastructure located in Paris, Madrid, Berlin, New York, I don't know. So, that made it, back then, when we released the first versions, I don't remember anymore, on the order of one hundred fifty thousand lines of code, something like that. Dropped very quickly.

**Léna** [46:49]: Yes, of course.

**Thomas Baignères** [46:50]: Afterward, there are things—regularly, I talked about the servers on A.W.S.—we keep bringing that up in every context. Every version.

**Léna** [46:53]: And the starting observation is that, overall, end-to-end encryption with the existing players on the market, so WhatsApp, Signal, didn't hold up?

**Thomas Baignères** [46:56]: And I think those are interests that are certainly very divergent from ours, who have fun always bringing these things back up. It's really what we want to achieve. And with companies like Clever, I think we're capable of doing that. I think the impact is quite small. So, actually, security is two things. I recommend to these people to... That is to say, in the marketing message, surprisingly, everyone talks about end-to-end encryption. To save time and work on their own solutions.

**Léna** [47:06]: Interesting. Clever, overall, they have their servers in France mainly? But historically, what motivated this tech choice?

**Thomas Baignères** [47:10]: And it's actually paradoxical because when we talk about encryption, we're already talking about something technical.

**Léna** [47:10]: Well, they are capable.

**Thomas Baignères** [47:11]: Well, they have servers in France, but they are capable of putting this cloud layer on sovereign infrastructure in the sense of the country where we're going, actually.

**Léna** [47:13]: And it turns out, you didn't even ask yourselves the question because you had to...

**Léna** [47:15]: We did ask ourselves the question.

**Thomas Baignères** [47:17]: We did ask ourselves the question. Actually, we really have to go back to the beginning of time. Okay. So they are capable of moving. So they do real sovereignty, but not just sovereignty at the level—when we look at it for ourselves—they can go to a country and say you have an infrastructure. When we started coding the server part, it was twenty seventeen. We might talk about private conversation. Honestly, at that time, and I mean at that time, otherwise I'll get slaughtered, no European cloud is, in terms of cloud—so the software layer on top of the hardware layer—at the level of A.W.S. Actually, the idea, what people think, I think, of a private conversation, they say to themselves, we go into a room that maybe looks like this one, we might remove the microphones, and we talk to each other. There you go, we give you the software layer that allows your infrastructure to be a super infrastructure. And there are companies like us, actually, capable, almost, of deploying a completely sovereign messaging system for a country. And no one can listen. Actually, there is no player in the world that is at A.W.S.'s level at that time. And when we say completely sovereign, it's that we give them the keys to the truck. So, we know who we're talking to. Not one. And we know that no one else is listening. That is to say, there is real honesty in the approach. Period.

**Léna** [47:44]: That makes sense.

**Thomas Baignères** [47:44]: It's two things, what I just said. And we say, security, we guarantee it through our cryptography. We know who we're talking to, that's the authenticity of the interlocutor. That's also what made us get along very well.

**Léna** [47:48]: Okay.

**Thomas Baignères** [47:49]: Availability is guaranteed by the best in the world. And we know there's no microphone, in this case, bad example, but no one else can listen.

**Léna** [47:51]: If we shift a bit to the sales cycle of the Olvid product, historically,

**Thomas Baignères** [47:52]: There you go. At that time, we don't know how things will turn out. So, it's two aspects, authenticity and confidentiality. But in any case, we know one thing, it's that a solution that doesn't arrive... It's two things, security. You send a message, it doesn't arrive on the other side, you're dead. Confidentiality is encryption. Regardless of the quality, of the encryption, of all that.

**Léna** [48:01]: How long has it been already between the development and Olvid's first customer?

**Thomas Baignères** [48:02]: And everyone's talking about it. WhatsApp talks about it, Signal talks about it, everyone's talking about it. People say, yeah, but my message never arrived. And that's end-to-end. You get uninstalled immediately. And we can come back to what that means later. An eternity.

**Léna** [48:08]: An eternity, oh yeah.

**Thomas Baignères** [48:09]: So it's actually, as we saw it, it was an eternity. And if it doesn't arrive within 300 milliseconds, roughly, we uninstall you almost as fast. Roughly speaking, there's no server somewhere playing a role in the cryptography. Already, there was an eternity because at the beginning, we had nothing to sell. So we just need something that works. However, authentication—knowing who we're talking to—on Signal, on WhatsApp, on lots of messaging apps that do end-to-end encryption, authentication is not end-to-end. So at the beginning, we tell ourselves, we need a cloud layer that lets us have as little code as possible for the server side. When we launch the app in 2019, there's no paid option. And basically, the marketing, if we can call it that, is, well, you have an instant messaging app that does end-to-end security, so encryption, authentication. That will be able to scale on its own. And when I say on its own, really on its own, I have an example to give. At all. What does that mean concretely? When we get in touch with someone on WhatsApp or Signal, we go through a phone number, our app contacts a centralized directory of the solution that gives us the keys, the recipient's public keys. And that, well, we'll give credit to César Mathieu, a developer who, in addition to the Android version, the Android client, has to code and maintain the entire server infrastructure. There's nothing to sell, it's really free. But we got roasted. We got roasted because there are people who are absolutely right to say, but that's not possible. You're operating at a loss there. And in fact, the answer is well, yeah. There are two of us. And at some point, we're forced to simplify life to the max. And this recipient's public key, we hope it's really the recipient's public key and not... We're at a loss, but we need to get known.

**Léna** [48:41]: Yes, to outsource, of course.

**Thomas Baignères** [48:42]: Well, we're at a loss. We had 12 users. A different public key whose private key became known to a third party. So it didn't cost very much.

**Léna** [48:45]: The justification, at least, makes sense.

**Thomas Baignères** [48:46]: But yes, at that time, each user had a cost and strictly decreased the little funds we had. And in fact, there are all kinds of attacks based on this simple idea that ultimately, there's an intermediary who himself—this directory I was talking about—depends on other intermediaries, on the S.M.S. network.

**Léna** [48:48]: And so, in 2017, meanwhile, the European ecosystem developed a bit in terms of cloud.

**Thomas Baignères** [48:54]: But we absolutely had to make this thing known. So it was a gamble, in a way. It's not huge compared to everything else.

**Léna** [48:58]: You didn't do the migration little by little.

**Thomas Baignères** [48:59]: It was somewhere obvious that we would one day build something that would sell. Anyway, there are all kinds of intermediaries that mean authentication is not end-to-end.

**Léna** [49:00]: But yes, so you're getting globally roasted on this topic.

**Thomas Baignères** [49:03]: And there, all of a sudden, we find ourselves in a model. But yes, at the beginning, we had absolutely nothing to sell. In fact, we're not too sure who we're talking to. Which would drive Cédric completely crazy.

**Léna** [49:07]: How did you react at the time?

**Thomas Baignères** [49:08]: Technologically, we don't know, in fact, apart from trusting the third party, the directory. But that's it.

**Léna** [49:10]: Did it influence, precisely, the fact that today you're at Clever Cloud?

**Thomas Baignères** [49:10]: And so the first thing historically that we did and that we sold was calls. So we don't really know who we're talking to. However, we know it's super encrypted to that person. And it's something that even today, it's the second thing after A.W.S., that we get roasted on social media all the time: you'll never make it because your calls, making a call on Olvid, an encrypted call, it's a paid option. So it didn't influence, because it was a long time ago, in a way. It makes no sense. Well, in startup time, it was a very long time ago, in fact. In fact, authentication is an absolute prerequisite to confidentiality. What we did, we said, well, there you go. So it didn't really influence, in fact, because the... The idea must be to protect yourself from the network in its entirety, including from our own server infrastructure or any server infrastructure, in fact. So already, we knew we were at A.W.S. Where it's free—I insist with quotes on free—most solutions are. What I found dishonest at the time was that journalists had said, 'We discovered they're at A.W.S.' But for us, it was historically what allowed us all of a sudden to switch from a purely free, at-a-loss model to a model that started generating revenue. It was written in seven different places on our website.

**Léna** [49:35]: Yes, you didn't hide it.

**Thomas Baignères** [49:36]: We never hid it. We've always been transparent about it. So the 'We discovered they're at A.W.S.' thing. So to discover—to discover—you just have to go to, roughly, the homepage of the site.

**Léna** [49:42]: And how do you price a call, precisely?

**Thomas Baignères** [49:46]: The homepage—I'm exaggerating a little—but it's the second page of the site. If even today I ask myself the question. It's complicated because in fact, pricing depends a lot on the person you have in front of you. Well, the word discover has broad shoulders. So I found that miserable. Yes, it's dishonest. It's dishonest because it suggests that we also tried to hide things. If I could, I mean, it would be free for families with their children, because that's not what it's about. What wasn't explicitly said, but honestly, if you read between the lines, that's what you understand. Well, anyway. And it would cost very, very much for those who absolutely need it, whose life depends on it. And above all, it's really within everyone's reach to know where the servers are. There's really no need to have done a well-being in cyber studies to be able to see it. But it's not possible to do things like that. And somewhere, it's not necessarily fair either. And again, the technical argument was always the same. It's hyper complicated, honestly. So somewhere, what we did, what we do in these cases, is say, OK, very well, we let a tiny bit of the wave pass, we let 48 hours of roasting pass, and then we said, we're going to answer. We aligned ourselves a bit with certain semi-mass-market cybersecurity offers. There were a lot of wet fingers, in fact. Yes, of course. There's no magic formula. So we took all the questions we saw on social media, we compiled them, we said, OK, one by one, we're going to answer point by point.

**Léna** [50:26]: And does it still evolve today?

**Thomas Baignères** [50:28]: It evolves, yes, but because now the offer is much more fleshed out than at the time. By saying, there you go, the answers will suit you or they won't. There's not just calls.

**Léna** [50:33]: Okay, so just to go back overall on how you went to market to sell the different products.

**Thomas Baignères** [50:35]: That's what we're able to tell you about these things. And it worked rather well, in fact.

**Léna** [50:40]: So there's a free offer.

**Léna** [50:43]: For an average citizen.

**Thomas Baignères** [50:45]: It installs. It installs. Olvid on the App Store, on Google Play or on our website. Very quickly, it falls back. Well, there you go.

**Léna** [50:49]: Yes, of course.

**Thomas Baignères** [50:50]: Then there are things that, regularly, I was talking about the servers at A.W.S., we keep bringing that up at every opportunity. We install it, we use it completely free. And I insist, it's very important to me. It's the only messaging app that is truly free. And that, I think, represents interests that are certainly divergent from ours, who enjoy constantly bringing these things back up. Because there is no data collected. There is no data collected. Impossible.

**Léna** [51:01]: Okay. So that's free.

**Thomas Baignères** [51:02]: I think the impact is quite limited.

**Léna** [51:02]: There's a freemium model where certain features are paid.

**Thomas Baignères** [51:03]: I recommend that these people... save time and work on their own solutions. Absolutely. And the two paid features, let's say for the general public, are calls and multi-device.

**Léna** [51:09]: But historically, what motivated this technical choice? And it turns out you didn't even ask yourselves the question because it was necessary...

**Thomas Baignères** [51:13]: The ability to get in touch with someone on their phone, their smartphone, to arrive home on their P.C. or their Mac, to open Olvid and we pick up the conversation where we left off.

**Léna** [51:15]: We did ask ourselves the question.

**Thomas Baignères** [51:17]: We did ask ourselves the question. In fact, we really need to go back to the very beginning. When we started coding the server side, it was 2017. To have that kind of fluidity across two, three, four, five different devices. Honestly, at that time, and I mean at that time, otherwise I'll get crucified, no European cloud is, in terms of cloud, so the software layer on top of the hardware layer, at the level of A.W.S.

**Léna** [51:28]: Yes, because there, you have several devices to authenticate, precisely. And a business offering which is the core of users today or not? Or is it distributed?

**Thomas Baignères** [51:38]: Well, it was... When we launched the business offering, that's what suddenly really moved us into another category as a company. In fact, there is no player in the world who is at the level of A.W.S. at that time. Not one. Period.

**Léna** [51:44]: That makes sense.

**Thomas Baignères** [51:45]: And we say, security is guaranteed by our cryptography. And the two rise in parallel, I would say. Availability is guaranteed by the best in the world. Actually, there's something surprising happening for a while now. Well. At that time, we didn't know how things would turn out. There was one thing we had never really worked on: in-app purchases, as we call them, so the ability to buy calls or multi-device within the app. But anyway, we knew one thing: a solution that doesn't deliver... We send a message, it doesn't arrive on the other side, you're dead. Because we had always told ourselves, it will never work, the general public doesn't buy this kind of thing. Regardless of quality, encryption, all that. People say, yes, but my message never arrived. We're very happy they use the app for free. We uninstall you immediately. And calls, all that. And if it doesn't arrive within 300 milliseconds, roughly, we uninstall you almost as fast. We reworked them, we reworked the design, different things, just to present things in a less naive way. So, we just need something that works. So, at the beginning, we said we need a cloud layer that allows us to have as little code as possible to write for the server part. Following users who told us "But how can I buy a license?" We told them "But you go into the app and you go into the 37th menu at the top left." Who will be able to scale on their own. And when I say on their own, really on their own, I have an example to give. And there, there's a "Buy" button. 37th menu. And that, well, we'll give credit to Mathieu, a developer who, in addition to the Android version, the Android client, has to code and maintain the entire server infrastructure. So, we did that correctly.

**Léna** [52:30]: In terms of the X, it wasn't simple at the beginning.

**Thomas Baignères** [52:34]: That's a nice way of putting it. So we redid the work. There are two of us. And it exploded in a number of countries. And at some point, we had to simplify things as much as possible.

**Léna** [52:41]: Yes, to outsource, of course.

**Thomas Baignères** [52:41]: In France, not really, because it's not particularly that. It's the App Store problem.

**Léna** [52:45]: The justification, in any case, makes sense. In France, overall, the French are quite... And so, 2017, meanwhile, the European ecosystem has developed a bit in terms of cloud. They have a lot of trouble switching to paid on certain apps or even certain modules within apps, unlike other cultures where, in fact, it's logical and normal to pay for apps or in-app services, precisely. Didn't you do the migration little by little? In any case, we build a product in France that we rely on neighboring countries, obviously, which is less the case in France, and it's cultural.

**Thomas Baignères** [53:07]: I also think there is a perceived risk. Because if we look at the countries where it worked, we can possibly have ideas about why they need to have secure calls.

**Léna** [53:12]: and even in European Union countries. But so, yes, you are globally...

**Thomas Baignères** [53:15]: Yes, of course. The United States and Russia, to name the two biggest, where we went from almost zero users to many more.

**Léna** [53:18]: A bit slammed on that topic. How did you react at the time? It's super interesting that one of your first markets was the United States. Did that influence, precisely, the fact that today you are at CleverCloud?

**Thomas Baignères** [53:26]: Honestly, we were surprised. That is to say that when we saw the progression curve... Well, it didn't influence, because it was a long time ago, somewhere.

**Léna** [53:30]: You didn't anticipate that, did you?

**Thomas Baignères** [53:31]: Well, in startup terms, it was a very long time ago, actually. Not really. And I think we have two extraordinary salespeople. In addition to those who are really committed to Olvid, there's our friend Donald. So, it didn't really influence things, actually, because the... Well, and our friend Marc, who every time there are new WhatsApp terms of service, or every time Mr. does something. So already, we knew we were at A.W.S. What I found dishonest at the time was that journalists had said "We discovered they are at A.W.S." When Donald Trump does something, basically, people end up getting a bit scared. It was written in seven different places on our website.

**Léna** [53:49]: Yes, you didn't hide it.

**Thomas Baignères** [53:50]: We never hid it, we were always transparent about it. And so, overall... So the "We discovered they are at A.W.S." thing, well, to discover, to discover, you just have to go to, basically, the homepage of the site. They worry, actually, about their own communication. So, I think all serious cybersecurity players, somewhere, benefit from these two salespeople. The homepage, I'm exaggerating a little, but it's the second page of the site.

**Léna** [54:01]: But overall, it kind of exploded in the United States since Donald Trump's election.

**Thomas Baignères** [54:04]: Well, he's an easy target, the word discover. So that, I found that despicable.

**Léna** [54:06]: Before, it was less the case.

**Thomas Baignères** [54:07]: Yes, it's dishonest.

**Léna** [54:08]: Yes, that's for sure, that makes sense.

**Thomas Baignères** [54:08]: It's dishonest because it suggests that we also tried to hide things.

**Léna** [54:10]: Okay, and so this model for businesses is still different?

**Thomas Baignères** [54:13]: What wasn't explicitly said, but honestly, if you read between the lines, that's what you understand. Yes, actually, it's the third one. And above all, it's really within everyone's reach to know where the servers are. That one, actually, allows us... You really don't need to have a degree in cybersecurity to be able to see it. Already, to understand the thing, to get back to the fundamentals of Olvid, there's one thing that strikes you immediately when you use the app, and that's that getting in touch with someone is very different from other apps. And again, the technical argument was always the same. So, somewhere along the line, what we did in these cases is say, OK, very well, we let a little bit of the wave pass, we let forty-eight hours of carnage pass, and then we said, we're going to respond. Saying, here, the answers will suit you or they won't. On other apps, everything is automatic. It works by itself. That's what we're able to tell you about these things.

**Léna** [54:36]: You just enter your number.

**Thomas Baignères** [54:37]: You enter a number, you share your address book, so along the way, personal data of people who haven't necessarily agreed to have it shared, but that's just how it is. And it worked pretty well, actually. So, we took all the questions we saw on social media, we compiled them, we said, OK, one by one, we're going to answer point by point. Because in any case, in forty-eight hours, I don't have percentages to give because we didn't have the means to measure the thing, but it really was... And after that, it works by itself because there's actually this directory that acts as an intermediary and introduces people to each other. It died down very quickly.

**Léna** [54:49]: Yes, of course.

**Thomas Baignères** [54:50]: Afterwards, there are things that, regularly, I was talking about the servers at A.W.S., that, we continue to bring up at every opportunity. It's both a security flaw and a viral phenomenon that some find practical, that others, like me, find detestable. And that, I think, is interests that are very certainly divergent from ours, who have fun always bringing these things back up. I hate the idea that I need contacts to know who I need to talk to. I think the impact is quite low. I recommend to these people to save time and work on their own solutions. On Olvid, it's very different. When you launch the app, you have no contacts.

**Léna** [55:09]: But historically, what motivated this tech choice?

**Thomas Baignères** [55:10]: It's not a bug, it's a feature. That's why we call it a private messenger.

**Léna** [55:13]: And it turns out, you didn't even ask yourselves the question because you had to...

**Thomas Baignères** [55:13]: That is to say, we give the user the means to say, I want to talk to such and such a person, whom I potentially have in front of me at that moment, it takes three seconds to get in touch, you don't even need to know the person's phone number,

**Léna** [55:15]: We did ask ourselves the question.

**Thomas Baignères** [55:17]: We did ask ourselves the question. Actually, you really have to go back to the beginning. When we started coding the server part, we were in two thousand seventeen. To get in touch in three seconds by, for example, doing a double Q.R. code scan while showing each other the apps. Honestly, at that time, and I say at that time, otherwise I'll get slaughtered, no European cloud is at the level of A.W.S. in terms of cloud, meaning the software layer on top of the hardware layer. Once we did that, after that it works by itself. So then, getting in touch is simple. But above all, there's one thing, and that's that it's super easy not to get in touch with someone. That is to say, what I mean by that, when you install an app like Telegram, for example, today, when you enter your phone number, even if you don't enter the address book, you don't give Telegram access to your address book, actually, there isn't a single actor in the world that is at A.W.S.'s level at that time. Not one. Period.

**Léna** [55:44]: That makes sense.

**Thomas Baignères** [55:45]: And we say, security, we guarantee it through our cryptography. Availability, it is guaranteed by the best in the world. All of a sudden, we have lots of people saying 'Hey, but you're trying Telegram. There you go.' Why? Because they shared your number with Telegram. At that time, we don't know how things will turn out. And so, you, when you give it, Telegram knows that actually, you might be interested in such and such a person. But in any case, we know one thing, which is that a solution that doesn't arrive... You send a message, it doesn't arrive on the other side, you're dead. So, you can tell. Actually, all that virality, me, dead and buried, I think that's... Regardless of the quality, the encryption, all that. It can be useful for all sorts of things.

**Léna** [56:05]: It's so that the user goes to the app.

**Thomas Baignères** [56:05]: People say to themselves, yes, but my message never arrived. Exactly, it remains, whether it's constantly polled, etc. We uninstall you immediately. And if it doesn't arrive within three hundred milliseconds, roughly, we uninstall you almost as fast. I advocate for a world where the app is at the service of the human and not the other way around. So, you just need something that works. It's absolutely bigger than that. So, at the beginning, we say to ourselves, we need a cloud layer that allows us to have as little code as possible to do for the server part.

**Léna** [56:16]: Yes, but globally against the grain of what the G.A.F.A.M. and other mastodons work to develop apps so that we are rather at their service.

**Thomas Baignères** [56:21]: Which will be able to scale by itself. And when I say by itself, really by itself, I have an example to give. And that, there you go, and there is still, let's give credit to Caesar, Mathieu, a developer who, in addition to the Android version, the Android client, has to code and maintain the entire server infrastructure. I don't know if it's really against the grain. It was when we started. Today, I'm not sure it is as much. If we even look, well not even, at a company like Apple for example, when we look at their latest W.W.D.C., we see to what extent actually we are two. And at some point, you have to simplify life to the maximum.

**Léna** [56:41]: Yes, to outsource, of course.

**Thomas Baignères** [56:44]: Somewhere, despite their giant size, and I find that we associate them way too much with other companies, whereas they have a completely different business model, we see to what extent they make an effort to actually allow people to disconnect,

**Léna** [56:45]: The justification, in any case, makes sense. And so, two thousand seventeen, in the meantime, the European ecosystem has developed a bit in terms of cloud. You didn't do the migration little by little?

**Thomas Baignères** [56:59]: Not to be forced to go back to their products all the time, etc. So, there are people who joined us in two thousand nineteen. And we see it as developers, because they put a lot of sticks in our wheels, precisely to avoid building apps that allow going in a direction that is really to the detriment of the end user. There you go, we have Cédric Sylvestre who joined us and Jacques-André Bondy joined us too. Basically, I don't think you can build a company with two profiles that are still very, very similar. They haven't reached the end yet. Two Ph.D.s in crypto who don't know much about business development, although Mathieu certainly still has things that I don't know because he's so good. But I think we have to give them credit for those things. There are mastodons that make these efforts. But anyway, there are marketing problems, go-to-market, business plans. There are people who work with conviction too in the big companies.

**Léna** [57:27]: No doubt, that's for sure.

**Thomas Baignères** [57:27]: There are tons of things that we can obviously learn to do.

**Léna** [57:29]: Your first customers are public sector clients.

**Thomas Baignères** [57:30]: But it's much better to surround yourself with people for whom it's their job, who do it well and who avoid pitfalls.

**Léna** [57:32]: On your website, you mention the RAID. Was that the first client who trusted you and said...

**Thomas Baignères** [57:37]: So we surrounded ourselves with the best possible people. Maybe not the first. No, not the first ones. And we were four in 2019. They did it very early in our life and I will always be extremely grateful to them.

**Léna** [57:42]: And did you know each other before or did you make a call to...

**Thomas Baignères** [57:45]: And it was an incredible experience to meet people like that.

**Léna** [57:45]: Well, we knew each other.

**Thomas Baignères** [57:46]: We knew each other before. I think that, regardless of the field in which you launch your startup, it's really not just anyone. It was very intimidating.

**Léna** [57:54]: He must have also been intimidated by a cryptographer.

**Léna** [57:56]: No, in the RAID, he doesn't feel intimidated.

**Thomas Baignères** [57:59]: Today, we are absolutely friends.

**Léna** [58:01]: That's what you think. I don't know.

**Thomas Baignères** [58:03]: But I think it's very important to surround yourself with people who are stronger than you and in whom you have immense trust. But no, they trusted us early and we will always be grateful to them. For that and for many other things, by the way. Both are fundamental because it's not easy. But they weren't the first. But yes, let's say the public in France was at one point in our life, clearly, it must have represented seventy-five percent of our revenue at one point. Honestly, it's not easy. There are inevitably moments of stress. Whether things are going badly or even when things are going well, because you don't want to miss the boat when things are going well. So that's no longer the case today because big companies have gotten into it too. And those moments of stress, if you're not with people who are, let's say, wired to perfection, who manage to stay calm in complicated moments, with whom you have trust, where you tell yourself, these are things that must be done, I know who will handle them. So, they also started selling abroad because somehow, we manage to make the point that what we created is technology, it's science. And that if security is guaranteed by science, in fact, this security has no borders. Really well. Better than if I did it myself. It's extremely important.

**Léna** [58:37]: Yes, of course.

**Thomas Baignères** [58:39]: It's not just that we're sure because we're French.

**Léna** [58:39]: And so, overall, Jacques-André, he is rather...

**Thomas Baignères** [58:40]: Actually, that's not the point.

**Léna** [58:43]: Does he today have that marketing hat that was his original background?

**Thomas Baignères** [58:43]: We're sure because it's math that guarantees your data won't go all over the place.

**Léna** [58:48]: And same for...

**Thomas Baignères** [58:49]: And science knows no borders. So, it's a guarantee that is earning us a reputation well beyond France as well.

**Léna** [58:51]: Cédric, who is more on the business side. Is that still the case today?

**Léna** [58:57]: The use case for a company in the private sector, well in the public sector, obviously, they are naturally more inclined to turn to French solutions and what's more, secure ones in the sense of Olvid's security.

**Thomas Baignères** [59:05]: But then, in the day-to-day running, each their own...

**Léna** [59:09]: Yes, of course. And yet, it's you who has the C.E.O. hat today. For private companies, how did you approach the subject? Yes, that's it. How did that happen? Because it's true that it's not... You went to see them explaining technically speaking your differentiators. How, in any case, is it that tech profiles take on the C.E.O. hat, because with everything that represents today, so appearances at trade shows, in the media and so on. And the use case for a private company, what is it? Is it executive committees using it to talk to each other?

**Thomas Baignères** [59:27]: That's exactly it. That's it. That's exactly what we did. In fact, everything went through and it's perhaps one of the reasons why we took... Well, it doesn't displease me. I think that... There are times when I wonder if it was really the right choice. That much time, let's say, to develop. Because you could say that a few years for a startup is a long time. Because it can sometimes be burdensome and it sometimes has been. But we took time because we had to explain, we had to evangelize, as they say in the industry. So, we can come back to that. But in the moments, notably, the directive from Mrs. Borne, where there was... Which suited us very well, in fact. Because it's quite pleasant to make known years of work to people who listen and who are capable of understanding. A chain of events in the press where all of a sudden, we go from a completely confidential figure to almost a public person. So, we had a lot of interactions with C.I.S.O.s, typically, but also C.I.O.s who are interested in security or, more generally, technical people who move in the corporate world, cyber, etc.

**Léna** [59:58]: You're under the spotlight...

**Thomas Baignères** [01:00:05]: So, we pitched it an absolutely incalculable number of times. We answered a lot of technical questions behind that, etc. So, making the product known, how it works and the reasons why it works that way, that took time. Today, in our field, I think people are starting to really understand how it works and why it works that way and the benefits it can have for them. And to answer your question about use cases in companies, two use cases, at least initially essential, executive committee communication, they need an extremely simple application to use, just send a message, it should roughly resemble the habits they had before when they used other much less secure messaging apps. So it has to be simple to use, that it can be deployed automatically with M.D.M.s. And in the enterprise solution we have the means to reintroduce the notion of user directory. I've been saying for an hour that there is no directory in Olvid. In the enterprise version, we can reintroduce a directory. With the people of the company. It's the company's one. So, you end up with Olvid users in the company who can get in touch with each other with one click, automatically, thanks to the directory that runs in the company. So, the interests of this directory are aligned with the company, since it's the one that controls it. But they can also leave their company, go to the F.I.C., come here, and get in touch with whoever they want, with someone who downloaded Olvid. Who use it for free. So that, by the way, is a monumental differentiator, I think, compared to many enterprise solutions. We made a messaging app that works in enterprise, but still allows you to talk to other people, not just people in your company.

**Léna** [01:01:41]: Okay. And overall, one of your clients is Matignon. I have no idea what that represents. Well, the Élysée. It's the Élysée.

**Thomas Baignères** [01:01:51]: I'll allow myself to say it because Emmanuel Macron made it public. Which has a huge impact for us. Obviously, we had been working with them for a while, we didn't have the right to say it, or at least we didn't allow ourselves to. It's secret. In this world, what is not explicitly authorized is considered forbidden. It's as simple as that. And it's a culture that suits me quite well at a given moment. There's no need. We do our job.

**Léna** [01:02:17]: You do it in the shadows.

**Thomas Baignères** [01:02:18]: We do it in the shadows and we do it in a... way. But above all, we were so proud when we started working with the... It's not a question of politics. It's not about knowing whether we're close to one party or another. Because obviously, you have to go on social media. I mean, people say... Oh, but they're very close with En Marche, blah blah.

**Léna** [01:02:35]: Well, that makes sense. A company that started commercializing in 2021, I mean, En Marche has been in power for ten years. So, you couldn't be close to another party.

**Thomas Baignères** [01:02:46]: I had no power over the decision that was made. Well, or almost none. I had a vote. Anyway, it was quite a journey. When you start from nothing, from an idea where we thought it would be incredible to create what we used to jokingly call the most secure messaging app in the world. It would be incredible if one day we managed to equip the President. We did it. That day, when we got home, there was a tear in my eye. Of course, I'm still amazed.

**Léna** [01:03:19]: Congratulations. And now, how do you see the change of government? Do you think technological choices might be called into question, since presumably it won't be the same President anymore? We're all sure of that. How do you see things?

**Thomas Baignères** [01:03:32]: Yes, I think that could happen. But I think that regardless of the political side, all politicians are more or less technologically savvy, or have people who will brief them and tell them: it's not about promoting French Tech. We're not in the buzz, which is also important. We need to promote French technologies. But here, it's simply about saying we need a tool that secures France's communications better than any other. That's this one. And luckily, it's French too. So there's really no good reason to abandon it. So maybe I'm completely naive. Maybe we'll see each other again in a year and a half and I'll tell you, well, there you go, it happened. But I feel there's strictly no reason. And above all, we also get along very well with people who are not political at all, who are the entire technical side of these institutions, the ministries in particular, people who work around the clock, who are brilliant here, but who asked us... We didn't get here by chance.

**Léna** [01:04:33]: Who also helped you make progress in development.

**Thomas Baignères** [01:04:34]: They made us progress enormously and above all, they challenged us to no end because obviously they can't afford to make mistakes. Really not. So they really pushed us hard and it was fantastic to work with them. These are people who are here today and will be here tomorrow too. So this rapport and this trust that we give them and that they give us, I think that's there, I hope, unshakeable.

**Léna** [01:04:55]: Yes, of course. The Élysée doesn't include the Senate or Parliament? No, it's just the Élysée. It would also be interesting for this kind of messaging app to be democratized. We're doing everything we can.

**Thomas Baignères** [01:05:12]: But it's complicated because there's also a political dimension. Any choice made by one side is harder or easier for the other to make, it depends. France is a very political country. When we started this adventure, I remember talking to someone who said they didn't want to get into politics. Today, somehow, despite ourselves, we end up doing it. We talk to senators, we talk to deputies. We spoke out on end-to-end encryption issues. We explained all the harm we saw in the pseudo-solutions being proposed. Anyway, it would take too long to go back over that. But we end up doing it. Somehow, despite ourselves, we would have much preferred to spend one hundred percent of our time building the best possible solution. In fact, that's not possible.

**Léna** [01:05:58]: You have a real role of having to evangelize, of having to democratize these topics as well to the big players, or at least to the target audiences, which are the technical ecosystem around these institutions, around companies, obviously. And for whom it's... It also goes against everything they've been taught over the last few decades. That's clear. The public numbers I found date from twenty twenty-three. As you said, it's a world in the startup universe. There were already about one hundred thousand users back in twenty twenty-three. And in twenty twenty-six, today, it's...

**Thomas Baignères** [01:06:36]: We quadrupled. I don't know how to take that. If someone had told me that when we started, I would have signed with both hands. It's certain that compared to WhatsApp, it must be two thousand times less. But well, we are at four hundred thousand users. Active ones, so we're not talking about downloads. So these are really people who use the app. I'm very proud of that, but I can understand that compared to huge American solutions, there's still some work to do.

**Léna** [01:07:06]: Anyway, there's still work to do and the ambition is big, but every day and every year that passes, you manage to convince more and more users. And I think that's the real point. Okay. Overall, if we look twelve to twenty-four months ahead, where do you want to take Olvid?

**Thomas Baignères** [01:07:30]: Twelve to twenty-four months, I think the notion of sovereignty, the famous multi-server setup, is crucial in our development. So we've really been working on that for a while. Earlier, I don't think I mentioned it, but for example, today, attachments, all photos, videos, everything you can send with your message, all of that already goes through a Clever Cloud infrastructure. That wasn't the case before. Everything went through AWS, well, almost everything. We had put some things on French infrastructure, but we were using AWS in Paris. But when I say French infrastructure, I mean Franco-French data centers. So this idea of being able to move toward a truly sovereign cloud, that's going to be one of the major development priorities. I think probably the most important one. If we have to keep just one, it's that.

**Léna** [01:08:24]: That's clear. And if we talk, obviously, about artificial intelligence in every possible way today in France and around the world, overall, A.I. works thanks to the amount of data it ingests and processes. Since you don't process any data, no metadata either, how do you integrate A.I. into the product? Is that even something you want?

**Thomas Baignères** [01:08:50]: Well, we can. Do it at a consumer scale, we don't know how. We're thinking about it. However, at the enterprise level, we already know how to do it. So in the enterprise version of the app, it's possible to deploy what we call bots, not the app itself. A bot is a user of the app, but not a person, a machine. Typically, a server, a program that runs in the infrastructure of the company that chose this option. Typically, a use case: we take Mistral, we make them work, we have their A.I. work on the company's confidential data. We create an A.I., we host it internally. How do we give access to the company's users, the employees, to this A.I.? We can do it via bots. Typically, we are not A.I. creators at all. I don't know much about it. But we already allow using on-premise A.I.s, as they say, via a communication channel that lets us know which A.I. you're talking to. Your question is end-to-end encrypted all the way to the A.I., which can know at a given moment who is asking the question, and can therefore ask whether this person has the right to access such and such information. If so, it does its A.I. work, calculates an answer that is sent directly into the conversation. So in fact, we have a chat with an A.I. that is the most secure chat in the world to that A.I.

**Léna** [01:10:14]: Okay, so yes, on-premise means in the companies' own infrastructure, not in Clever Cloud or AWS infrastructure.

**Thomas Baignères** [01:10:23]: We could potentially do things like that, but here, for example, suddenly, we need to be very transparent about the fact that the data will leave the pipe in the clear to be processed by A.I. And there, we might need to use cloud infrastructure, things like that. But here, we're in the very professional world of people who know what they're doing, who know what's acceptable and what isn't. So they make their choice based on that. And then, for the general public, maybe eventually, we'll have to see which direction it takes, but on-device A.I. So we see the efforts today, I still see them on Apple, but they're doing that work. We still consider that they're a bit behind compared to others, I think, on these topics. That said, given the price of their phone, we can understand, but they already allow doing a certain number of things directly on the phone. So there, if there are microscopic A.I.s on the phone doing extremely precise tasks, we're not talking about big L.L.M.s that are capable of doing everything. But maybe there are certain features that could rely on artificial intelligence and that we could allow ourselves to do because it remains closed on the user's device.

**Léna** [01:11:37]: But for example, a concrete feature for an average citizen, what would that be?

**Thomas Baignères** [01:11:41]: Summaries, translation. Typically, we land, the family group got carried away over the weekend while we were on a plane for twelve hours, we arrive, there are fifty messages, they give us a summary as quickly as possible. I imagine that's the kind of thing a local A.I. would be able to do on a nice iPhone.

**Léna** [01:12:00]: It's true we don't want to read fifty messages we missed. True. Okay, and if we move on to... Well, terms that, likewise, are also a bit trendy, but I like to understand concretely how that translates. If we talk about post-quantum encryption, what are the issues, given that the somewhat well-known messaging apps—Telegram, WhatsApp, Signal as well—have started migrating to it. For you, is it... Projects as well that you're going to work on or are you already perhaps?

**Thomas Baignères** [01:12:38]: So we're not there yet in the sense that Olvid is not, at the moment we're speaking, post-quantum. Mathieu, who has more than one string to his bow, I've already said, did his doctoral thesis exactly on these topics. So he knows a hundred times better than me.

**Léna** [01:12:52]: And that was twenty years ago.

**Thomas Baignères** [01:12:53]: It was twenty years ago but in reality on the scale of what's being done, I wouldn't say things haven't moved much since because they've moved enormously but these are issues we took into account from the very first line of design. So typically, when we look at the cryptography architecture at the heart of the application, we see that it's not that difficult to make this transition. Because in fact, we've known from the beginning that one day, we'll be forced to make this transition. So, I'm not saying the transition is easy to do. But it's just that we've known from day one that we're going to do it. Today, for us, it's not a priority one in the sense that we're not going to do it this year. However, we've said, I think next year. So, earlier, I said, if there were only one thing, it would be the infrastructure part. I think that if there are... Two, there's this thing which is fundamental.

**Léna** [01:13:41]: And if you had to popularize, for the listeners, overall, what does it mean to move to encryption...

**Thomas Baignères** [01:13:48]: Post-quantum?

**Léna** [01:13:50]: Current encryption to post-quantum encryption.

**Thomas Baignères** [01:13:52]: Current encryption, in the clear, there are several layers of encryption, if I may say so. The encryption layer that encrypts the messages, the wrappers around it, is already post-quantum. But it is on about... Well, among all those who do proper end-to-end encryption, Signal, WhatsApp, there's no problem from that point of view. In fact, what is not post-quantum among these actors, still today, I think, and in any case for us, is when we get in touch, there, we use public key cryptography. Which, they, use algorithms that are easy to break by quantum computers. Quantum computers which, today, don't exist, which will perhaps exist one day. We have fabulous startups in France, Alice and Bob, we have crazy companies. I had the chance to meet them, to know some people who work there. It looks pretty fabulous. That being said, we're on extremely long timeframes. So, I think, from my point of view in any case, no absolute urgency to do it now, there, urgently. However, at some point, we still have to go there. And we, we have in mind to do it next year.

**Léna** [01:14:54]: Okay.

**Thomas Baignères** [01:14:54]: There you go. And just to give you an idea, it's not about replacing. It's about adding and saying, well, at some point, we add, we don't make this post-quantum encryption mandatory. If only because people don't update their app at the same time. So there's definitely someone who updates his app right away. He can talk post-quantum, but next to him, the other one doesn't update. And so they absolutely have to manage to continue talking to each other. So we can't make the thing mandatory right away. And after a few months, we say okay, now, boom, it's mandatory for everyone.

**Léna** [01:15:28]: Fascinating. Really, this topic is fascinating. We could talk about it for two more hours. So, we're reaching the end of the exchange. Overall, if you had to recommend a person who would sit in your place and participate in this podcast, who would that be?

**Thomas Baignères** [01:15:46]: Well no, that's not nice. It's not nice because I'm going to get into trouble with so many people because we've met so many formidable people along the way that choosing one is hell. It's hell. Am I really obliged, here?

**Léna** [01:15:57]: Come on, two, if you want. But overall, you also have to leave room for other guests to mention other people.

**Thomas Baignères** [01:16:05]: Erwann Kérodie, Cybele Angel. Yes. A company... I like it, I really like it because me already, they have formidably succeeded. The guy is very nice, I knew him from before. So Erwann, he's a friend. And I like it because me, I had the chance to see them at the moment when, basically, they are not many. It's starting out. And it's one of the only companies I've had the chance to see at so many stages. And they've gone through so many things. They are in the United States now. Now, they are in the U.S., yes. So, those are the ones I know best, in fact. So, I'll limit myself to that because I don't know any other cyber company as well as that one. And besides, he'll be fantastic to have on.

**Léna** [01:16:45]: I'd be delighted to have him on. So, Erwan, you're truly welcome in this chair—he's been on my list for a while. Great. Thomas, thank you so much for your trust and your availability. So, what I take away from our conversation overall is that there are two components that make a messaging app truly secure: encryption and authentication. So I hope that message got across, that everyone listening will leave with that conviction. That today, we have 400,000 Olvid users. And I wish you exponential growth in the years to come, with markets around the world, particularly the United States and Russia, and the geopolitical context should move in that direction. Do you want to conclude or add something? No, but you did it magnificently. I think I'll let you have the final word. Sounds good. Well, if you're listening and you want to understand how cybersecurity is being built in Europe, I hope this episode gave you a piece of the answer. We'll continue to dig into the rest one episode at a time. Thank you very much, see you very soon. That's the end of this episode. Thanks for listening this far. If this conversation taught you something, subscribe on all your listening platforms. And if a name came to mind while you were listening—someone who works in security, who's starting their company, or who wants to understand how this market is being built—share the episode with them. That's how this podcast will reach the right ears. See you in the next episode. See you very soon.
