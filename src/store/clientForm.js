import { defineStore } from 'pinia';
import api from "@/services/api";
import * as utilis from "@/utils/utils.js";

const getInitialForm = () => ({
    id: null,
    name: "",
    name_en: "",
    dob: "",
    passport_no: "",
    date_of_issue: "",
    place_of_issue: "عدن",
    nationality: "YE",
    marital_status: 0,
    occupation_ref: "",
    mobile: "",
    photo: "",
    passport: "",
    letter_date: "",
    application_no: "",
    letter_no: "",
    office: "",
    agent: "",
    notes: "",
});

export const useClientFormStore = defineStore('clientForm', {
    state: () => ({
        form: getInitialForm(),
        initialForm: getInitialForm(), // For dirty checking
        form_errors: {},
        searchLoading: {
            offices: false,
            agents: false,
            occupations: false
        },
        // Options data
        placeOfIssueOptions: [],
        nationality_choices: [],
        marital_status_choices: [],
        offices: [],
        agents: [],
        occupations: [],
    }),

    getters: {
        isDirty: (state) => JSON.stringify(state.form) !== JSON.stringify(state.initialForm)
    },

    actions: {
        $reset() {
            this.form = getInitialForm();
            this.initialForm = getInitialForm();
            this.form_errors = {};
            this.offices = [];
            this.agents = [];
            this.occupations = [];
        },

        async searchData(query, endpoint, stateKey) {
            if (!query || query.length < 3) return;

            this.searchLoading[stateKey] = true;
            try {
                const { data } = await api.get(endpoint, { params: { search: query } });
                // Update the store state directly using the key (e.g., 'offices')
                this[stateKey] = data.results;
            } catch (e) {
                console.error("Search failed", e);
            } finally {
                this.searchLoading[stateKey] = false;
            }
        },

        async fetchMetadata() {
            const [choices, options] = await Promise.all([
                api.get(`/api/place-of-issue-choices/`),
                api.options("/api/client/"),
            ]);
            this.placeOfIssueOptions = choices.data;
            if (options?.data?.actions?.POST) {
                this.nationality_choices = options.data.actions.POST.nationality.choices;
                this.marital_status_choices = options.data.actions.POST.marital_status.choices;
            }
        },

        async fetchClient(id) {

            try {
                const { data } = await api.get(`/api/client/${id}/`);
                this.form = data;
                this.initialForm = JSON.parse(JSON.stringify(data));

                if (this.form.place_of_issue) {
                    const exists = this.placeOfIssueOptions.some(
                        (opt) => opt.value === this.form.place_of_issue
                    );

                    if (!exists) {
                        this.placeOfIssueOptions.push({
                            value: this.form.place_of_issue,
                            label: this.form.place_of_issue,
                        });
                    }
                }
            } catch (error) {
                this.form_errors = error.response?.data || {};
            }
        },

        async submit(customPlace) {
            this.form_errors = {};
            const payload = { ...this.form };

            // Sanitize
            payload.date_of_issue = utilis.removeTime(payload.date_of_issue);
            payload.dob = utilis.removeTime(payload.dob);
            payload.letter_date = utilis.removeTime(payload.letter_date);

            // Handle nullable fields
            const nullableFields = ['office', 'agent', 'occupation_ref'];
            nullableFields.forEach(field => {
                if (payload[field] === null) {
                    payload[field] = "";
                }
            });

            // Handle place_of_issue "other" case
            if (payload.place_of_issue === "other") {
                payload.place_of_issue = customPlace;
            }

            // Handle Files (logic from your original component)
            const handleFile = (key) => {
                if (typeof payload[key] === "string") delete payload[key];
                else if (payload[key] === null) payload[key] = "";
            };
            handleFile("photo");
            handleFile("passport");

            const isUpdate = !!payload.id;
            const method = isUpdate ? api.put : api.post;
            const url = isUpdate ? `/api/client/${payload.id}/` : `/api/client/`;

            try {
                await method(url, payload, {
                    headers: { "Content-Type": "multipart/form-data" }
                });
                return { success: true, isUpdate };
            } catch (error) {
                if (error.response?.data?.fields) {
                    this.form_errors = error.response.data.fields;
                }
                return { success: false };
            }
        }
    }


});