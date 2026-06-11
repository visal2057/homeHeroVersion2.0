--
-- PostgreSQL database dump
--


-- Dumped from database version 18.1
-- Dumped by pg_dump version 18.1

-- Started on 2026-06-06 22:59:31

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 5065 (class 0 OID 41538)
-- Dependencies: 226
-- Data for Name: announcements; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.announcements (id, title, message, target_audience, status, published_date, expiry_date, created_at, updated_at) FROM stdin;
1	Welcome to homehero	Hey everyone. Welcome to HomeHero!	ALL	ACTIVE	2026-06-06 21:49:02.258+05:30	\N	2026-06-06 19:57:27.450359+05:30	2026-06-06 19:57:27.450359+05:30
2	Maintenance break	we will be stopping the service tomorrow at 2 pm for 2 hours.	ALL	ACTIVE	2026-06-06 21:57:40.724+05:30	\N	2026-06-06 21:57:40.830796+05:30	2026-06-06 21:57:40.830796+05:30
\.


--
-- TOC entry 5061 (class 0 OID 41446)
-- Dependencies: 222
-- Data for Name: bookings; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.bookings (booking_id, booking_reference, service_category, job_type, client_name, service_provider_name, job_description, status, created_at, updated_at, booking_date) FROM stdin;
32	#BK-1041	Deep Cleaning	Direct job	Rohan De Silva	Kasun Silva	Routine deep cleaning for home layout.	Completed	2026-05-01 08:15:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-04 08:30:00+05:30
33	#BK-1042	Garden Maintenance	Open request	Amara Perera	\N	Trimming back yard edges and weeding.	Pending	2026-05-03 14:20:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-06 10:00:00+05:30
34	#BK-1043	Plumbing Repair	Direct job	Anura Fernando	Nuwan Gamage	Fixing baseline bathroom pipe layout.	Completed	2026-05-05 09:00:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-08 15:30:00+05:30
35	#BK-1044	Electrical Wiring	Open request	Nisha Wijesinghe	Asanka Pradeep	Checking secondary room board wiring lines.	Confirmed	2026-05-06 16:45:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-09 11:15:00+05:30
36	#BK-1045	AC Servicing	Direct job	Dinesh Gunawardena	Kamal Perera	Standard cleaning filter maintenance routine.	Completed	2026-05-10 11:10:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-12 09:00:00+05:30
37	#BK-1046	Home Painting	Open request	Priyanti Mendis	\N	Wall touchup preparation work requested.	Cancelled	2026-05-11 07:30:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-14 14:00:00+05:30
38	#BK-1047	Sofa & Carpet Cleaning	Direct job	Malith Rodrigo	Kasun Silva	Vacuuming living space rug layouts.	Completed	2026-05-13 13:00:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-16 16:45:00+05:30
39	#BK-1048	Lawn Mowing	Open request	Suresh Alwis	\N	Front yard green grass cutting service.	Pending	2026-05-15 18:22:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-17 08:00:00+05:30
40	#BK-1049	Leak Fix & Plumbing	Direct job	Kavindi Cooray	Dilan Jay	Tackling slow pressure main drain leak.	Completed	2026-05-16 15:05:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-18 11:30:00+05:30
41	#BK-1050	Fan Installation	Open request	Thilan Jayawardena	Asanka Pradeep	Mounting dining area setup fixture elements.	Confirmed	2026-05-18 10:40:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-20 13:00:00+05:30
42	#BK-1051	AC Repair	Direct job	Dilani Fonseca	Kamal Perera	Investigating unit cooling airflow blockages.	Completed	2026-05-19 08:55:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-22 10:30:00+05:30
43	#BK-1052	Wall Painting	Open request	Ruvini Jayatillake	\N	Priming entry partition surface block colors.	Pending	2026-05-22 11:15:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-25 15:00:00+05:30
44	#BK-1053	Kitchen Deep Cleaning	Direct job	Asanka Karunaratne	Kasun Silva	Scrubbing counter areas and range surface tops.	Confirmed	2026-05-24 14:00:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-27 09:30:00+05:30
45	#BK-1054	Garden Clearing	Open request	Menaka Peiris	\N	Removing old branch sweepings and debris layers.	Cancelled	2026-05-25 09:30:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-28 16:00:00+05:30
46	#BK-1055	Switchboard Repair	Direct job	Roshan Ranasinghe	Asanka Pradeep	Replacing three loose connection toggle items.	Confirmed	2026-05-28 16:10:00+05:30	2026-06-05 22:31:28.628244+05:30	2026-05-30 11:00:00+05:30
47	#BK-2011	Deep Cleaning	Direct job	Malith Rodrigo	Kasun Silva	Full house deep cleaning after tenancy shift.	Completed	2026-05-30 08:00:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-02 09:00:00+05:30
48	#BK-2012	Garden Maintenance	Open request	Suresh Alwis	\N	Trimming perimeter hedges and grass treatment.	Pending	2026-06-01 10:15:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-04 14:30:00+05:30
49	#BK-2013	Plumbing Repair	Direct job	Kavindi Cooray	Nuwan Gamage	Replacing faulty bathroom shower mixer tap.	Completed	2026-06-02 09:12:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-05 10:30:00+05:30
50	#BK-2014	Electrical Wiring	Open request	Thilan Jayawardena	Asanka Pradeep	Fixing backyard security light wiring setup.	Confirmed	2026-06-04 11:30:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-08 16:00:00+05:30
51	#BK-2015	AC Servicing	Direct job	Dilani Fonseca	Kamal Perera	Routine comprehensive filter washing cycle.	Completed	2026-06-07 14:22:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-10 11:00:00+05:30
52	#BK-2016	Home Painting	Open request	Ruvini Jayatillake	\N	Living room single feature wall color coat.	Cancelled	2026-06-09 17:05:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-12 08:30:00+05:30
53	#BK-2017	Sofa & Carpet Cleaning	Direct job	Asanka Karunaratne	Kasun Silva	Shampoo treatment for 5-seater fabric sofa set.	Completed	2026-06-11 10:40:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-15 13:00:00+05:30
54	#BK-2018	Lawn Mowing	Open request	Menaka Peiris	\N	Weed clearing and routine front lawn mowing.	Pending	2026-06-14 08:55:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-17 15:30:00+05:30
55	#BK-2019	Leak Fix & Plumbing	Direct job	Roshan Ranasinghe	Dilan Jay	Repairing a slow kitchen sink drain pipe leak.	Completed	2026-06-16 11:15:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-19 09:30:00+05:30
56	#BK-2020	Fan Installation	Open request	Rohan De Silva	Asanka Pradeep	Mounting two brand new KDK ceiling fans.	Confirmed	2026-06-19 14:00:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-22 14:00:00+05:30
57	#BK-2021	AC Repair	Direct job	Amara Perera	Kamal Perera	Diagnosing outdoor inverter unit noise issue.	Confirmed	2026-06-21 09:30:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-24 10:00:00+05:30
58	#BK-2022	Wall Painting	Open request	Anura Fernando	\N	Priming and painting external boundary wall.	Pending	2026-06-22 16:10:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-25 11:30:00+05:30
59	#BK-2023	Kitchen Deep Cleaning	Direct job	Nisha Wijesinghe	Kasun Silva	Degreasing exhaust hood and cooker hobs.	Confirmed	2026-06-24 13:05:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-27 15:00:00+05:30
60	#BK-2024	Garden Clearing	Open request	Dinesh Gunawardena	\N	Clearing up fallen monsoon branches and leaves.	Cancelled	2026-06-26 10:00:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-29 09:00:00+05:30
61	#BK-2025	Switchboard Repair	Direct job	Priyanti Mendis	Asanka Pradeep	Replacing burnt out main bedroom power socket.	Confirmed	2026-06-28 11:20:00+05:30	2026-06-05 22:38:40.197943+05:30	2026-06-30 13:30:00+05:30
\.


--
-- TOC entry 5059 (class 0 OID 41136)
-- Dependencies: 220
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (userid, username, email, password, role, unique_token, status, created_at, updated_at, last_login, failed_login_attempts) FROM stdin;
1	sys_admin	admin@system.com	admin123	SYSTEM_ADMIN	KAPJPX	ACTIVE	2026-05-30 16:43:58.701436+05:30	2026-05-30 16:43:58.701436+05:30	\N	0
2	verify_admin	admin@verify.com	verify123	VERIFICATION_ADMIN	THHD9M	ACTIVE	2026-05-30 16:43:58.701436+05:30	2026-05-30 16:43:58.701436+05:30	\N	0
10	malith_r	malith@example.com	hashed_pwd_10	Client	C10482	ACTIVE	2026-06-06 13:58:35.637961+05:30	2026-06-06 13:58:35.637961+05:30	\N	0
11	suresh_a	suresh@example.com	hashed_pwd_11	Client	C11930	ACTIVE	2026-06-06 13:58:35.637961+05:30	2026-06-06 13:58:35.637961+05:30	\N	0
12	kavindi_c	kavindi@example.com	hashed_pwd_12	Client	C12481	ACTIVE	2026-06-06 13:58:35.637961+05:30	2026-06-06 13:58:35.637961+05:30	\N	0
13	thilan_j	thilan@example.com	hashed_pwd_13	Client	C13049	ACTIVE	2026-06-06 13:58:35.637961+05:30	2026-06-06 13:58:35.637961+05:30	\N	0
14	dilani_f	dilani@example.com	hashed_pwd_14	Client	C14820	ACTIVE	2026-06-06 13:58:35.637961+05:30	2026-06-06 13:58:35.637961+05:30	\N	0
20	kasun_s	kasun@example.com	hashed_pwd_20	Provider	P20481	ACTIVE	2026-06-06 14:01:17.181181+05:30	2026-06-06 14:01:17.181181+05:30	\N	0
21	nuwan_g	nuwan@example.com	hashed_pwd_21	Provider	P21948	ACTIVE	2026-06-06 14:01:17.181181+05:30	2026-06-06 14:01:17.181181+05:30	\N	0
22	asanka_p	asanka@example.com	hashed_pwd_22	Provider	P22391	ACTIVE	2026-06-06 14:01:17.181181+05:30	2026-06-06 14:01:17.181181+05:30	\N	0
23	kamal_p	kamal@example.com	hashed_pwd_23	Provider	P23048	ACTIVE	2026-06-06 14:01:17.181181+05:30	2026-06-06 14:01:17.181181+05:30	\N	0
24	dilan_j	dilan@example.com	hashed_pwd_24	Provider	P24910	ACTIVE	2026-06-06 14:01:17.181181+05:30	2026-06-06 14:01:17.181181+05:30	\N	0
\.


--
-- TOC entry 5062 (class 0 OID 41476)
-- Dependencies: 223
-- Data for Name: clients; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.clients (userid, is_verified, is_online, completed_jobs, cancelled_jobs) FROM stdin;
10	t	f	5	0
11	t	t	2	1
12	t	f	8	0
13	t	f	0	0
14	t	t	4	2
\.


--
-- TOC entry 5063 (class 0 OID 41495)
-- Dependencies: 224
-- Data for Name: service_providers; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.service_providers (userid, category, is_verified, is_online, rejected_requests, completed_jobs, cancelled_jobs) FROM stdin;
20	cleaning	t	t	1	14	0
21	handywork	t	f	0	6	1
22	handywork	t	t	3	22	2
23	AC repair	t	f	0	9	0
24	gardening	f	f	0	0	0
\.


--
-- TOC entry 5071 (class 0 OID 0)
-- Dependencies: 225
-- Name: announcements_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.announcements_id_seq', 2, true);


--
-- TOC entry 5072 (class 0 OID 0)
-- Dependencies: 221
-- Name: bookings_booking_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.bookings_booking_id_seq', 61, true);


--
-- TOC entry 5073 (class 0 OID 0)
-- Dependencies: 219
-- Name: users_userid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_userid_seq', 2, true);


-- Completed on 2026-06-06 22:59:31

--
-- PostgreSQL database dump complete
--


