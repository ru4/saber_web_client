<template>
  <body class="A4" v-if="pin">
    <div
      v-if="!issue.status"
      class="noprint"
      style="
        position: fixed;
        top: 0;
        left: 0;
        background-color: yellow;
        width: 100%;
        height: 50px;
        z-index: 9999;
        text-align: center;
        font-size: xx-large;
      "
    >
      Warning: This report has been cancelled
    </div>
    <section class="sheet padding-10mm">
      <article style="padding-top: 35mm">
        <h2 style="font-size: 20pt; margin: 0; text-align: center">Medical Report</h2>
        <hr />
        <table style="width: 100%">
          <tbody>
            <tr>
              <td colspan="2" class="text-bold nowrap font-14">
                <span class="font-15"
                  >Name: {{ issue.client_data?.name_en || issue.client_data?.name }}</span
                >
                <br />
                <span class="font-13">Date of Birth: {{ issue.client_data?.dob }}</span>
                <br />
                <span class="font-13"
                  >Examination Date: {{ issue.report_data.report_date }}</span
                >
              </td>

              <td style="padding: 0px; direction: ltr" rowspan="4">
                <span
                  style="
                    display: inline-block;
                    background: #eee;
                    display: inline-block;
                    width: 120px;
                    height: 159px;
                    border: 3px solid #000;
                    overflow: hidden;
                  "
                >
                  <img
                    v-if="allow_photo"
                    :src="issue.client_data?.photo"
                    alt="client photo"
                    style="display: block; height: 100%; margin: 0 auto"
                  />
                </span>
                <table
                  style="
                    font-size: 12px;
                    margin-left: 5px;
                    border: 3pt solid #000;
                    font-family: 'Arial';
                    display: inline-block;
                    height: 159px;
                  "
                >
                  <tbody>
                    <tr>
                      <td style="padding: 0">
                        <p style="margin: 0" class="nowrap dir-ltr text-bold">
                          SABERTESTS.COM
                          <br />
                          ID: {{ get_issue_uid(issue_uid) }}
                        </p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 0">
                        <p style="margin: 0" class="nowrap dir-ltr text-bold">
                          PIN: {{ pin }}
                        </p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 0; text-align: center">
                        <vue-qrcode
                          type="image/png"
                          :value="issue.qr_code"
                          :color="{ dark: '#000000ff', light: '#ffffffff' }"
                          :height="94.48"
                        ></vue-qrcode>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
            <tr>
              <td class="text-bold font-14 nowrap">
                Nationality: {{ issue.client_data?.nationality }}
              </td>
              <td class="text-bold font-14 nowrap">
                Passport No: {{ issue.client_data?.passport_no }}
              </td>
            </tr>

            <tr>
              <td class="text-bold font-14 nowrap">
                Marital Status:
                {{ issue.client_data?.marital_status }}
              </td>
              <td class="text-bold font-14 nowrap">
                Place of Issue: {{ issue.client_data?.place_of_issue }}
              </td>
            </tr>
            <tr>
              <td class="text-bold font-14 nowrap">
                Occupation:
                {{ issue.client_data?.occupation_name || issue.client_data?.occupation }}
              </td>
              <td class="text-bold font-14 nowrap">
                Date of Issue: {{ issue.client_data?.date_of_issue }}
              </td>
            </tr>
            <tr>
              <td
                v-if="issue.client_data?.application_no"
                class="text-bold font-14 nowrap"
              >
                Application No: {{ issue.client_data?.application_no }}
              </td>
              <td
                v-if="issue.client_data?.office_name"
                colspan="2"
                class="text-bold font-14 nowrap"
              >
                Office Name: {{ issue.client_data?.office_name }}
              </td>
            </tr>
            <tr>
              <td v-if="issue.client_data?.letter_no" class="text-bold font-14 nowrap">
                Letter No: {{ issue.client_data?.letter_no }}
              </td>
              <td
                v-if="issue.client_data?.letter_date"
                colspan="2"
                class="text-bold font-14 nowrap"
              >
                Letter Date: {{ issue.client_data?.letter_date }}
              </td>
            </tr>
          </tbody>
        </table>

        <hr />
        <table class="font-13" style="width: 100%">
          <tbody>
            <tr>
              <td>
                Medical History: 1. Allergy and Asthma
                <template v-if="issue.report_data.history_of_respiratory_diseases"
                  >&#9745;</template
                >
                <template v-else>&#9634;</template>
              </td>
              <td>
                2. Mental and Neurological Disorders (Epilepsy, Depression, etc.)
                <template v-if="issue.report_data.mental_illnesses">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
            </tr>
          </tbody>
        </table>

        <table
          class="report-details-table font-13"
          border="1"
          cellspacing="0"
          cellpadding="0"
          style="width: 100%"
        >
          <tbody>
            <tr>
              <td colspan="3" style="width: 45%" class="subtitle center-text">
                General Medical Examination
              </td>
              <td colspan="4" class="subtitle center-text">Laboratory Tests</td>
            </tr>
            <tr>
              <td rowspan="2" class="center-text">Visual Acuity</td>
              <td colspan="2" class="nowrap">
                Right Eye: <br />
                {{ get_normality_en(issue.report_data.right_eye) }}
              </td>
              <td colspan="4" rowspan="2" class="br-0 left-text nowrap align-top">
                General Urine Examination:
                {{ get_normality_en(issue.report_data.general_urine_examination) }}
                <br />
                Sugar: {{ issue.report_data.sugar || "Nil" }}
                <br />
                Albumin: {{ issue.report_data.albumin || "Nil" }}
              </td>
            </tr>
            <tr>
              <td colspan="2" class="nowrap">
                Left Eye: <br />
                {{ get_normality_en(issue.report_data.left_eye) }}
              </td>
            </tr>
            <tr>
              <td>Other Eye Diseases: {{ issue.report_data.other_eyes_illnesses }}</td>
              <td colspan="2"></td>
              <td colspan="4" rowspan="3" class="br-0 align-top left-text nowrap">
                General Stool Examination:
                {{ get_normality_en(issue.report_data.general_stool_examination) }}
                <br />
                Worms: {{ issue.report_data.worms || "Nil" }}
                <br />
                Bacteria: {{ issue.report_data.bacteria || "Nil" }}
                <br />
                V.Cholera: {{ issue.report_data.v_cholera || "Nil" }}
              </td>
            </tr>
            <tr>
              <td class="subtitle center-text">Examination Type</td>
              <td style="width: 10%" class="subtitle center-text">Normal</td>
              <td style="width: 10%" class="subtitle center-text">Abnormal</td>
            </tr>
            <tr>
              <td>Hearing</td>
              <td>
                <template v-if="!issue.report_data.hearing">&#10004;</template>
              </td>
              <td>
                <template v-if="issue.report_data.hearing">&#10004;</template>
              </td>
            </tr>
            <tr>
              <td class="nowrap">Chest X-Ray <span class="dir-ltr">C.X.R</span></td>
              <td>
                <template v-if="!issue.report_data.chest_xray">&#10004;</template>
              </td>
              <td>
                <template v-if="issue.report_data.chest_xray">&#10004;</template>
              </td>
              <td colspan="4" class="subtitle center-text">Blood &amp; Plasma Tests</td>
            </tr>
            <tr>
              <td>ECG</td>
              <td>
                <template v-if="!issue.report_data.ecg">&#10004;</template>
              </td>
              <td>
                <template v-if="issue.report_data.ecg">&#10004;</template>
              </td>
              <td>H.I.V</td>
              <td class="nowrap center-text dir-ltr" style="width: 20pt">
                Positive
                <template v-if="issue.report_data.hiv">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
              <td class="nowrap center-text dir-ltr" style="width: 20pt">
                Negative
                <template v-if="!issue.report_data.hiv">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
              <td colspan="1" class="left-text br-0 dir-ltr">H.I.V</td>
            </tr>
            <tr>
              <td class="nowrap">Clinical Examination of Lungs</td>
              <td>
                <template v-if="!issue.report_data.clinical_examination_of_lungs"
                  >&#10004;</template
                >
              </td>
              <td>
                <template v-if="issue.report_data.clinical_examination_of_lungs"
                  >&#10004;</template
                >
              </td>
              <td class="nowrap">Hepatitis B</td>
              <td class="nowrap center-text dir-ltr" style="width: 20pt">
                Positive
                <template v-if="issue.report_data.hbsag">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
              <td class="nowrap center-text dir-ltr" style="width: 20pt">
                Negative
                <template v-if="!issue.report_data.hbsag">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
              <td colspan="1" class="left-text br-0 dir-ltr">H.B.S.Ag</td>
            </tr>
            <tr>
              <td>Abdominal Clinical Examination</td>
              <td>
                <template v-if="!issue.report_data.abdominal_clinical_examination"
                  >&#10004;</template
                >
              </td>
              <td>
                <template v-if="issue.report_data.abdominal_clinical_examination"
                  >&#10004;</template
                >
              </td>
              <td class="nowrap">Hepatitis C</td>
              <td class="nowrap center-text dir-ltr" style="width: 20pt">
                Positive
                <template v-if="issue.report_data.hcv">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
              <td class="nowrap center-text dir-ltr" style="width: 20pt">
                Negative
                <template v-if="!issue.report_data.hcv">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
              <td colspan="1" class="left-text br-0 dir-ltr">H.C.V.</td>
            </tr>
            <tr>
              <td class="nowrap">Clinical Examination of Limbs</td>
              <td>
                <template v-if="!issue.report_data.clinical_examination_of_limbs"
                  >&#10004;</template
                >
              </td>
              <td>
                <template v-if="issue.report_data.clinical_examination_of_limbs"
                  >&#10004;</template
                >
              </td>
              <td class="nowrap">V.D.R.L / Syphilis</td>
              <td class="nowrap center-text dir-ltr" style="width: 20pt">
                Positive
                <template v-if="issue.report_data.vdrl">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
              <td class="nowrap center-text dir-ltr" style="width: 20pt">
                Negative
                <template v-if="!issue.report_data.vdrl">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
              <td colspan="1" class="left-text br-0 dir-ltr">V.D.R.L.</td>
            </tr>
            <tr>
              <td class="nowrap">Clinical Examination of Skin</td>
              <td>
                <template v-if="!issue.report_data.clinical_examination_of_skin"
                  >&#10004;</template
                >
              </td>
              <td>
                <template v-if="issue.report_data.clinical_examination_of_skin"
                  >&#10004;</template
                >
              </td>
              <td>Malaria</td>
              <td class="nowrap center-text dir-ltr" style="width: 20pt">
                Positive
                <template v-if="issue.report_data.mps">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
              <td class="nowrap center-text dir-ltr" style="width: 20pt">
                Negative
                <template v-if="!issue.report_data.mps">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
              <td colspan="1" class="left-text br-0 dir-ltr">M.P.S</td>
            </tr>
            <tr>
              <td>Height</td>
              <td colspan="2" class="center-text">
                {{ issue.client_data?.last_height || issue.client_data?.height }} cm
              </td>
              <td colspan="1" class="nowrap bl-0">Blood Sugar:</td>
              <td colspan="2" class="bl-0 br-0 dir-ltr center-text">
                {{ issue.report_data.b_sugar }} mg/dl
              </td>
              <td colspan="1" class="left-text br-0 dir-ltr">Bl. Sugar:</td>
            </tr>
            <tr>
              <td colspan="3"></td>
              <td colspan="1" class="nowrap bl-0">Blood Urea:</td>
              <td colspan="2" class="bl-0 br-0 dir-ltr center-text">
                {{ issue.report_data.b_urea }} mg/dl
              </td>
              <td colspan="1" class="left-text br-0 dir-ltr">B. Urea:</td>
            </tr>
            <tr>
              <td colspan="3">
                Blood Pressure: {{ issue.report_data.blood_pressure }} mmHg
              </td>
              <td colspan="1" class="bl-0">Total Bilirubin:</td>
              <td colspan="2" class="bl-0 br-0 dir-ltr center-text">
                {{ issue.report_data.tbs }} mg/dl
              </td>
              <td colspan="1" class="left-text br-0 dir-ltr">TBS:</td>
            </tr>
            <tr>
              <td colspan="3" rowspan="2">
                Notes: {{ issue.report_data.general_examination_notes }}
              </td>
            </tr>
            <tr>
              <td colspan="4">Notes: {{ issue.report_data.lab_tests_notes }}</td>
            </tr>
          </tbody>
        </table>

        <table class="font-13" style="width: 100%">
          <tbody>
            <tr>
              <td class="subtitle" style="width: 15%">Result:</td>
              <td class="subtitle" style="width: 10%">FIT</td>
              <td style="width: 10%">
                <template v-if="!issue.report_data.result">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td class="subtitle">UNFIT</td>
              <td style="width: 10%">
                <template v-if="issue.report_data.result">&#9745;</template>
                <template v-else>&#9634;</template>
              </td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
        <table class="font-13" style="width: 100%">
          <tbody>
            <tr>
              <td style="width: 50%" class="subtitle center-text">Head of Laboratory</td>
              <td style="width: 50%" class="subtitle center-text">
                Dr. {{ issue.doctor.first_name }} {{ issue.doctor.last_name }}
              </td>
            </tr>
          </tbody>
        </table>
      </article>
    </section>
  </body>
</template>

<style scoped>
body {
  margin: 0;
  direction: ltr;
}

.sheet {
  margin: 0;
}

body.A4 .sheet {
  width: 180mm;
  height: auto;
}

.A4 {
  justify-content: center;
  font-family: "Arial";
  font-weight: bold;
  direction: ltr;
}

.sheet {
  margin: 0 auto;
}

.A4 hr {
  margin: 0;
}

.center-text {
  text-align: center;
}

.report-details-table td {
  border-width: thin;
}

.left-text {
  text-align: left;
}

.right-text {
  text-align: right;
}

.align-top {
  vertical-align: top;
}

.subtitle {
  font-weight: bold;
}

td {
  padding: 0 5pt;
}

.bt-0 {
  border-left: 0;
}

.bb-0 {
  border-bottom: 0;
}

.br-0 {
  border-right: 0;
}

.bl-0 {
  border-left: 0;
}

.nowrap {
  white-space: nowrap;
}

.dir-ltr {
  direction: ltr;
}

.text-bold {
  font-weight: bold;
}

.font-13 {
  font-size: 11pt;
}

.font-14 {
  font-size: 12pt;
}

.font-15 {
  font-size: 14pt;
}
</style>

<script>
import { ref, reactive, onMounted, getCurrentInstance } from "vue";
import VueQrcode from "vue-qrcode";
import { get_issue_uid } from "@/script.js";

export default {
  components: { VueQrcode },
  setup() {
    const { proxy } = getCurrentInstance();
    const axios = proxy.axios;

    const issue = reactive({
      id: "",
      issue_uid: "",
      random_pin: "",
      qr_code: "",
      report_data: {},
      doctor: {},
      created: "",
      status: 1,
    });

    const choices = reactive({
      nationality: "",
      marital_status: "",
      fittness: "",
      positivity: "",
      normality: "",
      status: "",
    });

    const issue_uid = ref(0);
    const pin = ref(0);
    const allow_photo = ref(true);

    const getData = async () => {
      try {
        const response = await axios.get(
          `/api/report-issue/${issue_uid.value}/?pin=${pin.value}&is_english=true`
        );
        const options_response = await axios.get("/api/choices/");

        if (options_response) {
          Object.assign(choices, options_response.data);
        }

        if (response) {
          Object.assign(issue, response.data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    const get_normality_en = (value) => {
      return value ? "Abnormal" : "Normal";
    };

    onMounted(() => {
      issue_uid.value = proxy.$route.params.issue_uid;
      pin.value = proxy.$route.params.pin;
      getData();
    });

    return {
      get_issue_uid,
      issue,
      choices,
      issue_uid,
      pin,
      allow_photo,
      getData,
      get_normality_en,
    };
  },
};
</script>
