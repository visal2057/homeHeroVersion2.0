--
-- PostgreSQL database dump
--


-- Dumped from database version 18.1
-- Dumped by pg_dump version 18.1

-- Started on 2026-06-06 22:58:27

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
-- TOC entry 882 (class 1247 OID 41528)
-- Name: announcement_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.announcement_status AS ENUM (
    'DRAFT',
    'SCHEDULED',
    'ACTIVE',
    'ARCHIVED'
);


ALTER TYPE public.announcement_status OWNER TO postgres;

--
-- TOC entry 879 (class 1247 OID 41520)
-- Name: audience_type; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.audience_type AS ENUM (
    'ALL',
    'CLIENTS',
    'PROVIDERS'
);


ALTER TYPE public.audience_type OWNER TO postgres;

--
-- TOC entry 867 (class 1247 OID 41436)
-- Name: booking_status_enum; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.booking_status_enum AS ENUM (
    'Pending',
    'Confirmed',
    'Completed',
    'Cancelled'
);


ALTER TYPE public.booking_status_enum OWNER TO postgres;

--
-- TOC entry 864 (class 1247 OID 41431)
-- Name: job_type_enum; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.job_type_enum AS ENUM (
    'Direct job',
    'Open request'
);


ALTER TYPE public.job_type_enum OWNER TO postgres;

--
-- TOC entry 227 (class 1255 OID 41134)
-- Name: generate_six_char_token(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.generate_six_char_token() RETURNS character varying
    LANGUAGE plpgsql
    AS $$
DECLARE
    chars TEXT := '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    result VARCHAR(6) := '';
    i INT;
BEGIN
    FOR i IN 1..6 LOOP
        result := result || substr(chars, floor(random() * length(chars) + 1)::INT, 1);
    END LOOP;
    RETURN result;
END;
$$;


ALTER FUNCTION public.generate_six_char_token() OWNER TO postgres;

--
-- TOC entry 228 (class 1255 OID 41468)
-- Name: update_bookings_timestamp(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.update_bookings_timestamp() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$;


ALTER FUNCTION public.update_bookings_timestamp() OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 226 (class 1259 OID 41538)
-- Name: announcements; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.announcements (
    id integer NOT NULL,
    title character varying(150) NOT NULL,
    message text NOT NULL,
    target_audience public.audience_type DEFAULT 'ALL'::public.audience_type NOT NULL,
    status public.announcement_status DEFAULT 'DRAFT'::public.announcement_status NOT NULL,
    published_date timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    expiry_date timestamp with time zone,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.announcements OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 41537)
-- Name: announcements_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.announcements_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.announcements_id_seq OWNER TO postgres;

--
-- TOC entry 5088 (class 0 OID 0)
-- Dependencies: 225
-- Name: announcements_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.announcements_id_seq OWNED BY public.announcements.id;


--
-- TOC entry 222 (class 1259 OID 41446)
-- Name: bookings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bookings (
    booking_id integer NOT NULL,
    booking_reference character varying(20) NOT NULL,
    service_category character varying(100) NOT NULL,
    job_type public.job_type_enum NOT NULL,
    client_name character varying(150) NOT NULL,
    service_provider_name character varying(150),
    job_description text,
    status public.booking_status_enum DEFAULT 'Pending'::public.booking_status_enum,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    booking_date timestamp with time zone NOT NULL
);


ALTER TABLE public.bookings OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 41445)
-- Name: bookings_booking_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.bookings_booking_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.bookings_booking_id_seq OWNER TO postgres;

--
-- TOC entry 5089 (class 0 OID 0)
-- Dependencies: 221
-- Name: bookings_booking_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.bookings_booking_id_seq OWNED BY public.bookings.booking_id;


--
-- TOC entry 223 (class 1259 OID 41476)
-- Name: clients; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.clients (
    userid integer NOT NULL,
    is_verified boolean DEFAULT false NOT NULL,
    is_online boolean DEFAULT false NOT NULL,
    completed_jobs integer DEFAULT 0 NOT NULL,
    cancelled_jobs integer DEFAULT 0 NOT NULL
);


ALTER TABLE public.clients OWNER TO postgres;

--
-- TOC entry 224 (class 1259 OID 41495)
-- Name: service_providers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.service_providers (
    userid integer NOT NULL,
    category character varying(100) NOT NULL,
    is_verified boolean DEFAULT false NOT NULL,
    is_online boolean DEFAULT false NOT NULL,
    rejected_requests integer DEFAULT 0 NOT NULL,
    completed_jobs integer DEFAULT 0 NOT NULL,
    cancelled_jobs integer DEFAULT 0 NOT NULL
);


ALTER TABLE public.service_providers OWNER TO postgres;

--
-- TOC entry 220 (class 1259 OID 41136)
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    userid integer NOT NULL,
    username character varying(50) NOT NULL,
    email character varying(255) NOT NULL,
    password character varying(255) NOT NULL,
    role character varying(50) NOT NULL,
    unique_token character varying(6) DEFAULT public.generate_six_char_token() NOT NULL,
    status character varying(20) DEFAULT 'ACTIVE'::character varying NOT NULL,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    last_login timestamp with time zone,
    failed_login_attempts integer DEFAULT 0 NOT NULL
);


ALTER TABLE public.users OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 41135)
-- Name: users_userid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_userid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_userid_seq OWNER TO postgres;

--
-- TOC entry 5090 (class 0 OID 0)
-- Dependencies: 219
-- Name: users_userid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_userid_seq OWNED BY public.users.userid;


--
-- TOC entry 4907 (class 2604 OID 41541)
-- Name: announcements id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.announcements ALTER COLUMN id SET DEFAULT nextval('public.announcements_id_seq'::regclass);


--
-- TOC entry 4894 (class 2604 OID 41449)
-- Name: bookings booking_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bookings ALTER COLUMN booking_id SET DEFAULT nextval('public.bookings_booking_id_seq'::regclass);


--
-- TOC entry 4888 (class 2604 OID 41139)
-- Name: users userid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN userid SET DEFAULT nextval('public.users_userid_seq'::regclass);


--
-- TOC entry 4930 (class 2606 OID 41555)
-- Name: announcements announcements_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.announcements
    ADD CONSTRAINT announcements_pkey PRIMARY KEY (id);


--
-- TOC entry 4922 (class 2606 OID 41467)
-- Name: bookings bookings_booking_reference_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT bookings_booking_reference_key UNIQUE (booking_reference);


--
-- TOC entry 4924 (class 2606 OID 41465)
-- Name: bookings bookings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT bookings_pkey PRIMARY KEY (booking_id);


--
-- TOC entry 4926 (class 2606 OID 41489)
-- Name: clients clients_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clients
    ADD CONSTRAINT clients_pkey PRIMARY KEY (userid);


--
-- TOC entry 4928 (class 2606 OID 41511)
-- Name: service_providers service_providers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.service_providers
    ADD CONSTRAINT service_providers_pkey PRIMARY KEY (userid);


--
-- TOC entry 4914 (class 2606 OID 41162)
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- TOC entry 4916 (class 2606 OID 41158)
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (userid);


--
-- TOC entry 4918 (class 2606 OID 41164)
-- Name: users users_unique_token_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_unique_token_key UNIQUE (unique_token);


--
-- TOC entry 4920 (class 2606 OID 41160)
-- Name: users users_username_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_username_key UNIQUE (username);


--
-- TOC entry 4931 (class 1259 OID 41556)
-- Name: idx_announcements_audience_status; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_announcements_audience_status ON public.announcements USING btree (target_audience, status);


--
-- TOC entry 4932 (class 1259 OID 41557)
-- Name: idx_announcements_published_date; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_announcements_published_date ON public.announcements USING btree (published_date DESC);


--
-- TOC entry 4935 (class 2620 OID 41469)
-- Name: bookings trigger_update_bookings_timestamp; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER trigger_update_bookings_timestamp BEFORE UPDATE ON public.bookings FOR EACH ROW EXECUTE FUNCTION public.update_bookings_timestamp();


--
-- TOC entry 4933 (class 2606 OID 41490)
-- Name: clients clients_userid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clients
    ADD CONSTRAINT clients_userid_fkey FOREIGN KEY (userid) REFERENCES public.users(userid) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- TOC entry 4934 (class 2606 OID 41512)
-- Name: service_providers service_providers_userid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.service_providers
    ADD CONSTRAINT service_providers_userid_fkey FOREIGN KEY (userid) REFERENCES public.users(userid) ON UPDATE CASCADE ON DELETE CASCADE;


-- Completed on 2026-06-06 22:58:27

--
-- PostgreSQL database dump complete
--


