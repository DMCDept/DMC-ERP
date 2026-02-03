using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using System.Drawing;
using DMC_System.iServices.Core.Pos;
using System.Net;
using System.Reflection.Emit;
using System.Runtime.InteropServices.ComTypes;
using DMC_System.iServices.Core.Gld;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Diagnostics.Contracts;
using System.Web.UI;
using System.Xml.Linq;
using System.Data.SqlClient;
using System.Data;
using System.IO;

namespace DMC_System.iServices.Core.Pos
{
    /// <summary>
    /// Summary description for Transaction_Upload
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Transaction_Upload : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Transaction_Upload()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        private string GetConnectionString(out string debugInfo)
        {
            debugInfo = "Init";
            try
            {
                string iPath = System.Configuration.ConfigurationManager.AppSettings["iPath"];
                string iDatabases = System.Configuration.ConfigurationManager.AppSettings["iDatabases"];
                debugInfo = "iPath: " + iPath + ", iDatabases: " + iDatabases;

                if (string.IsNullOrEmpty(iPath) || string.IsNullOrEmpty(iDatabases)) return null;

                // Handle tilde appropriately if MapPath is used
                string xmlPath = HttpContext.Current.Server.MapPath(Path.Combine(iPath, iDatabases));
                debugInfo += ", Resolved Path: " + xmlPath;

                if (!File.Exists(xmlPath))
                {
                   debugInfo += " [FILE NOT FOUND]";
                   return null;
                }

                XDocument doc = XDocument.Load(xmlPath);
                var connection = doc.Descendants("Connection")
                                    .FirstOrDefault(c => (string)c.Attribute("Name") == "BusinessCn");

                if (connection != null)
                {
                    var connStringNode = connection.Element("String");
                    if (connStringNode != null)
                    {
                        return connStringNode.Value.Trim();
                    }
                    debugInfo += " [String Element Not Found]";
                }
                else
                {
                    debugInfo += " [Connection BusinessCn Not Found]";
                }
            }
            catch (Exception ex) 
            {
                debugInfo += " [Exception: " + ex.Message + "]";
            }
            return null;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetOrigin(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? RegisterQID = null;
            if (Data[0].Length != 0)
            {
                Guid g;
                if (Guid.TryParse(Data[0], out g)) RegisterQID = g;
            }

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
            {
                Guid g;
                if (Guid.TryParse(Data[1], out g)) TransactionQID = g;
            }

            System.Guid? iAccountQID = null;


            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Transaction_Upload Transaction_Upload = new iCore.Pos.POS_Transaction_Upload(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Transaction_Upload.GetOrigin(
                    RegisterQID,
                    TransactionQID);
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetView(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? RegisterQID = null;
            if (Data[0].Length != 0)
            {
                Guid g;
                if (Guid.TryParse(Data[0], out g)) RegisterQID = g;
            }

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
            {
                Guid g;
                if (Guid.TryParse(Data[1], out g)) TransactionQID = g;
            }

            System.Guid? iAccountQID = null;


            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Transaction_Upload Transaction_Upload = new iCore.Pos.POS_Transaction_Upload(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Transaction_Upload.GetView(
                    RegisterQID,
                    TransactionQID
          );
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Transaction_Upload_Sp_Qry(string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string UserName = Credential[2].Trim();
            try {
               iCode.ValidateClient validateClient = new iCode.ValidateClient(Credential[0], Credential[1], UserName);
               if (!validateClient.IsValidated()) return "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application\"}";
            } catch { }
            #endregion

            string debugInfo;
            string connString = GetConnectionString(out debugInfo);
            if (string.IsNullOrEmpty(connString)) return "{\"iClass\":\"Danger\", \"iMessage\":\"Connection string BusinessCn not found. Debug: " + debugInfo + "\"}";

            string iID = Data[0];
            string Top = Data[2];
            string Where = Data[3];
            string Order = Data[5];
            


            // Fix: Map iUID search to iSID column in [POS].[UPA_Transaction_Uploads]
            // Actually, we are searching Transactions now.
            
            DataTable dt = new DataTable();
            try 
            {
                using (SqlConnection conn = new SqlConnection(connString))
                {
                    // Select T.* (Base Transaction) and U.* (Upload Info)
                    // We flip the join: Transactions_v LEFT JOIN Uploads
                    // effectively: Show me all sales, and if I uploaded details, show them too.

                    // View: [POS].[Transactions_UPA_V]
                    string sql = "SELECT ";
                    if(!string.IsNullOrEmpty(Top)) sql += "TOP " + Top + " ";
                    else sql += "TOP 100 "; 

                    sql += " * ";
                    sql += " FROM [POS].[Transactions_UPA_V] ";
                    sql += " WHERE 1=1 ";

                    // Search / Filter Logic
                    if (!string.IsNullOrEmpty(iID))
                    {
                          // Search by isid
                         sql += " AND isid = @iID ";
                    }
                    else 
                    {
                        if (!string.IsNullOrEmpty(Where)) 
                        {
                            // Fix Where clause
                            // Map generic aliases if passed, else assume correctly named columns
                             string safeWhere = Where.Replace("U.iSID", "isid").Replace("Trx.iSID", "isid").Replace("iSID", "isid");
                             sql += " AND " + safeWhere; 
                        }
                    }
                    
                    if (!string.IsNullOrEmpty(Order)) 
                    {
                        // Clean up Order
                         if(Order.Contains("Trx.")) Order = Order.Replace("Trx.", "");
                         if(Order.Contains("U.")) Order = Order.Replace("U.", "");
                         if(Order.ToLower() == "datetime") Order = "[DateTime]";
                         
                         sql += " ORDER BY " + Order;
                    }
                    else sql += " ORDER BY [DateTime] DESC"; 

                    using (SqlCommand cmd = new SqlCommand(sql, conn))
                    {
                        if (!string.IsNullOrEmpty(iID))
                        {
                            Guid g;
                            if (Guid.TryParse(iID, out g)) cmd.Parameters.AddWithValue("@iID", g);
                            else cmd.Parameters.AddWithValue("@iID", iID);
                        }
                        conn.Open();
                        SqlDataAdapter da = new SqlDataAdapter(cmd);
                        da.Fill(dt);
                    }
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            foreach (DataRow dr in dt.Rows)
            {
                var row = new Dictionary<string, string>();
                foreach (DataColumn dc in dt.Columns)
                {
                    object val = dr[dc];
                    string sVal = "";
                    if (val != null && val != DBNull.Value) 
                    {
                        if (dc.DataType == typeof(DateTime))
                            sVal = ((DateTime)val).ToString("yyyy-MM-dd HH:mm:ss");
                        else
                            sVal = val.ToString();
                    }
                    row[dc.ColumnName] = sVal;
                }
                rows.Add(row);
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"Loaded " + rows.Count + " rows.\", \"iData\": " + Js.Serialize(rows) + "}";
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Transaction_Upload_Sp_Ins(string[] Credential, string[] Data)
        {
            return SaveOrUpdateTransaction(Credential, Data, true);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iPos_Transaction_Upload_Sp_Upd(string[] Credential, string[] Data)
        {
            return SaveOrUpdateTransaction(Credential, Data, false);
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetTransactionDetails(string[] Credential, string iSID)
        {
             // New Method to get details using the ARABIC View SP
             string result = "";
             // Security Check
             string UserName = Credential[2].Trim();
             try {
                iCode.ValidateClient validateClient = new iCode.ValidateClient(Credential[0], Credential[1], UserName);
                if (!validateClient.IsValidated()) return "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application\"}";
             } catch { }

             string debugInfo;
             string connString = GetConnectionString(out debugInfo);
             if (string.IsNullOrEmpty(connString)) return "{\"iClass\":\"Danger\", \"iMessage\":\"Connection string BusinessCn not found. Debug: " + debugInfo + "\"}";

             DataTable dt = new DataTable();
             try 
             {
                 using (SqlConnection conn = new SqlConnection(connString))
                 {
                     using (SqlCommand cmd = new SqlCommand("[POS].[UPA_Transaction_Uploads_Sp_Qry]", conn))
                     {
                         cmd.CommandType = CommandType.StoredProcedure;
                         cmd.Parameters.AddWithValue("@iSID", iSID);
                         conn.Open();
                         SqlDataAdapter da = new SqlDataAdapter(cmd);
                         da.Fill(dt);
                     }
                 }
             }
             catch (Exception e)
             {
                 return "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
             }

             JavaScriptSerializer Js = new JavaScriptSerializer();
             List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
             foreach (DataRow dr in dt.Rows)
             {
                 var row = new Dictionary<string, string>();
                 foreach (DataColumn dc in dt.Columns)
                 {
                     row[dc.ColumnName] = dr[dc].ToString();
                 }
                 rows.Add(row);
             }
             return "{\"iClass\":\"Success\", \"iData\": " + Js.Serialize(rows) + "}";
        }

        private string SaveOrUpdateTransaction(string[] Credential, string[] Data, bool isInsert)
        {
            // Note: isInsert flag is less relevant now as Sp_Ins handles Upsert, but we keep signature.
            // Data[] mapping based on New Schema Guide
            
            string result = "";
            string UserName = Credential[2].Trim();
            try {
               iCode.ValidateClient validateClient = new iCode.ValidateClient(Credential[0], Credential[1], UserName);
               if (!validateClient.IsValidated()) return "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application\"}";
            } catch { }

            string debugInfo;
            string connString = GetConnectionString(out debugInfo);
            if (string.IsNullOrEmpty(connString)) return "{\"iClass\":\"Danger\", \"iMessage\":\"Connection string BusinessCn not found. Debug: " + debugInfo + "\"}";

            try 
            {
                using (SqlConnection conn = new SqlConnection(connString))
                {
                    // New Upsert SP
                    string spName = "[POS].[UPA_Transaction_Uploads_Sp_Ins]";
                    using (SqlCommand cmd = new SqlCommand(spName, conn))
                    {
                        cmd.CommandType = CommandType.StoredProcedure;
                        Action<string, object> AddParam = (name, val) => {
                            if (val == null || val.ToString() == "") cmd.Parameters.AddWithValue(name, DBNull.Value);
                            else cmd.Parameters.AddWithValue(name, val);
                        };

                        // Mapping based on Guide (0-index based)
                        AddParam("@iSID", Data[0]);
                        AddParam("@GroupInvoiceNo", Data[1]);
                        AddParam("@ExternalID", Data[2]);
                        AddParam("@CompanyName", Data[3]);
                        AddParam("@CompanyCode_UPA", Data[4]);
                        AddParam("@ReceiverEntity", Data[5]);
                        AddParam("@ReceiverCode_UPA", Data[6]);
                        AddParam("@HighLevel", Data[7]);
                        AddParam("@HighAdminEntity", Data[8]);
                        AddParam("@SupplyOrderNo", Data[9]);
                        
                        // Date parsing helper
                        Action<string, string> AddDate = (name, val) => {
                            if (string.IsNullOrEmpty(val)) cmd.Parameters.AddWithValue(name, DBNull.Value);
                            else {
                                DateTime dtVal;
                                if(DateTime.TryParse(val, out dtVal)) cmd.Parameters.AddWithValue(name, dtVal);
                                else cmd.Parameters.AddWithValue(name, DBNull.Value);   
                            }
                        };
                        
                        AddDate("@SupplyOrderDate", Data[10]);
                        AddParam("@InvoiceAmount", Data[11]);
                        AddParam("@PricedPermitAmount", Data[12]);
                        AddParam("@RetainedAmount", Data[13]);
                        AddParam("@CurrencyCode", Data[14]);
                        AddParam("@AmountEGP", Data[15]);
                        AddParam("@DeliveryPermitNo", Data[16]);
                        AddDate("@InvoiceDate", Data[17]);
                        AddDate("@ActualDeliveryDate", Data[18]);
                        AddParam("@PaymentStatus", Data[19]);
                        AddParam("@PaymentBatchNo", Data[20]);
                        AddDate("@PaymentDate", Data[21]);
                        AddParam("@LocalOrImported", Data[22]);
                        AddParam("@TaxableAmount", Data[23]);
                        AddParam("@NonTaxableAmount", Data[24]);
                        AddParam("@ReturnsAmount", Data[25]);
                        AddParam("@InspectionAddition", Data[26]);
                        AddParam("@Notes", Data[27]);
                        AddParam("@DueDate", Data[28]);
                        AddDate("@ActualInvoiceReceiveDate", Data[29]);
                        AddDate("@ActualInspectionReceiveDate", Data[30]);
                        AddParam("@UPAInvoiceStatus", Data[31]);
                        AddParam("@CollectorName", Data[32]);
                        AddParam("@GP", Data[33]);
                        AddDate("@FiscalInvoiceDate", Data[34]);
                        AddParam("@ApprovedBy", Data[35]);
                        AddParam("@PermitBoxType", Data[36]);
                        AddParam("@InspectionBoxType", Data[37]);
                        AddParam("@NormalStamps", Data[38]);
                        AddParam("@ExtraStamps", Data[39]);
                        AddParam("@CommercialIndustrialProfit", Data[40]);
                        AddParam("@VAT", Data[41]);
                        AddParam("@DelayPenalty", Data[42]);
                        AddParam("@ReturnsClaims", Data[43]);
                        AddParam("@MiscRevenues", Data[44]);
                        AddParam("@NetDeductionFromAdvances", Data[45]);
                        AddParam("@NetTransferredToBank", Data[46]);

                        // Audit
                        // AddParam("@iEntry", HttpContext.Current.User.Identity.Name); 
                        // int userId;
                        // if(int.TryParse(HttpContext.Current.User.Identity.Name, out userId)) cmd.Parameters.AddWithValue("@iEntry", userId);
                        // else cmd.Parameters.AddWithValue("@iEntry", DBNull.Value);

                        // AddParam("@iEntrySystem", "POS_Uploads_New");

                    try
                    {
                        conn.Open();
                        cmd.ExecuteNonQuery();
                        result = "{\"iClass\":\"Success\", \"iMessage\":\"Saved successfully.\"}";
                    }
                    catch (Exception ex)
                    {
                        string paramInfo = "Count: " + cmd.Parameters.Count;
                        // Optional: List names
                        // foreach(SqlParameter p in cmd.Parameters) paramInfo += ", " + p.ParameterName;
                        
                        result = "{\"iClass\":\"Danger\", \"iMessage\":\"DEBUG: " + ex.Message + " | Params: " + paramInfo + "\"}";
                        return result;
                    }

                }
            }
            }
            catch (Exception e)
            {
                 result = "{\"iClass\":\"Danger\", \"iMessage\":\"DEBUG: " + e.Message + "\"}";
                 return result;
            }

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iPos_Transaction_Upload_Sp_Del(string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string UserName = Credential[2].Trim();
            try {
               iCode.ValidateClient validateClient = new iCode.ValidateClient(Credential[0], Credential[1], UserName);
               if (!validateClient.IsValidated()) return "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application\"}";
            } catch { }
            #endregion

            string debugInfo;
            string connString = GetConnectionString(out debugInfo);
            if (string.IsNullOrEmpty(connString)) return "{\"iClass\":\"Danger\", \"iMessage\":\"Connection string BusinessCn not found. Debug: " + debugInfo + "\"}";

            string iSID = Data[0]; // Assuming Data[0] is iSID

            try
            {
                using (SqlConnection conn = new SqlConnection(connString))
                {
                    using (SqlCommand cmd = new SqlCommand("[POS].[UPA_Transaction_Uploads_Sp_Del]", conn))
                    {
                        cmd.CommandType = CommandType.StoredProcedure;
                        cmd.Parameters.AddWithValue("@iSID", iSID);
                        conn.Open();
                        cmd.ExecuteNonQuery();
                        result = "{\"iClass\":\"Success\", \"iMessage\":\"Deleted Successfully.\"}";
                    }
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
            }
            return result;
        }


        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "iQID": result = true; break;
                //case "LanguageCultureQID": result = true; break;
                //case "ObjectID": result = false; break;
                //case "Key1St": result = true; break;
                //case "Key2Nd": result = true; break;
                //case "Key3Rd": result = true; break;
                //case "Key4Th": result = true; break;
                //case "KeyOther": result = true; break;
                case "ColumnName": result = true; break;
                case "DataText": result = true; break;
                //case "LanguageCultureQID_Name": result = true; break;
                case "LanguageCultureQID_iUID": result = true; break;
                //case "iAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "RegisterQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "iSID": result = true; break;
                case "iVID": result = true; break;
                case "DateTime": result = true; break;
                case "UploadBy": result = true; break;
                case "UPAID": result = true; break;
                case "Contract": result = true; break;
                case "DocumentType": result = true; break;
                case "ReconicleNumber": result = true; break;
                case "DeliveryPriceType": result = true; break;
                case "GPCode": result = true; break;
                case "Notes": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;

                default: result = false; break;
            }
            return result;
        }

        string Get_POS_Att_Transaction_Upload_Qry(System.Guid? RegisterQID, System.Guid? TransactionQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;


            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Transaction_Upload Transaction_Upload = new iCore.Pos.POS_Transaction_Upload(Hallmark);


            try
            {
                Transaction_Upload.POS_Transaction_Upload_Sp_Qry(
                                      ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    RegisterQID,
                                                    TransactionQID,
                                                    iAccountQID,

                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    Top,
                                                    Where,
                                                    Keyword,
                                                    Order);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Transaction_Upload.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Transaction_Upload.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_UPA_Transaction_Uploads_Sp_Ins(string[] Credential, string[] Data)
        {
            string result = "";
            
            // Connection String (DMC Catalog)
            string connString = "Data Source=172.16.1.13;Initial Catalog=DMC;Persist Security Info=True;User ID=auth;Password=123";

            using (System.Data.SqlClient.SqlConnection conn = new System.Data.SqlClient.SqlConnection(connString))
            {
                using (System.Data.SqlClient.SqlCommand cmd = new System.Data.SqlClient.SqlCommand("[POS].[POS_UPA_Transaction_Uploads_Sp_Ins]", conn))
                {
                    cmd.CommandType = System.Data.CommandType.StoredProcedure;
                    cmd.CommandTimeout = 300; // Increase timeout to 5 minutes

                     // Helpers
                    Func<string, object> PD = (val) => { decimal d; if (decimal.TryParse(val, out d)) return d; return DBNull.Value; };
                    Func<string, object> PDate = (val) => { DateTime d; if (DateTime.TryParse(val, out d)) return d; return DBNull.Value; };
                    Func<string, object> PBit = (val) => { bool b; if (bool.TryParse(val, out b)) return b; return DBNull.Value; };
                    Func<string, object> PStr = (val) => { return string.IsNullOrEmpty(val) ? (object)DBNull.Value : val; };

                    // Mapping
                    cmd.Parameters.AddWithValue("@iVID", PStr(Data[0]));
                    cmd.Parameters.AddWithValue("@DateTime", PDate(Data[1]));
                    cmd.Parameters.AddWithValue("@StoreName", PStr(Data[2]));
                    cmd.Parameters.AddWithValue("@RegisterName", PStr(Data[3]));
                    cmd.Parameters.AddWithValue("@ReceiptName", PStr(Data[4]));
                    cmd.Parameters.AddWithValue("@WarehouseName", PStr(Data[5]));
                    // Fallback logic for UploadByName
                    // User requested 'iEntry' variable usage
                    string uploadByName = Data[6];
                    if (string.IsNullOrEmpty(uploadByName)) 
                    {
                        // Try iEntry (HttpContext User) first as per user hint
                        string iEntry = HttpContext.Current.User.Identity.Name;
                        if (!string.IsNullOrEmpty(iEntry)) uploadByName = iEntry;
                        
                        // If still empty, try Credential
                        if (string.IsNullOrEmpty(uploadByName) && Credential.Length > 2) uploadByName = Credential[2].Trim();
                    }
                    cmd.Parameters.AddWithValue("@UploadByName", PStr(uploadByName));
                    cmd.Parameters.AddWithValue("@Total", PD(Data[7]));
                    cmd.Parameters.AddWithValue("@LocalItemTaxes", PD(Data[8]));
                    cmd.Parameters.AddWithValue("@LocalItemTotal", PD(Data[9]));
                    cmd.Parameters.AddWithValue("@BoxType", PStr(Data[10]));
                    
                    cmd.Parameters.AddWithValue("@HigherAdministrativeAuthority", PStr(Data[11]));
                    cmd.Parameters.AddWithValue("@ReceivingAuthority", PStr(Data[12]));
                    cmd.Parameters.AddWithValue("@HigherLevel", PStr(Data[13]));
                    cmd.Parameters.AddWithValue("@ExaminationNo", PStr(Data[14]));
                    cmd.Parameters.AddWithValue("@GroupedInvoiceNo", PStr(Data[15]));
                    cmd.Parameters.AddWithValue("@UPAID", PStr(Data[16]));
                    cmd.Parameters.AddWithValue("@CompanyName", PStr(Data[17]));
                    cmd.Parameters.AddWithValue("@CompanyCode", PStr(Data[18]));
                    cmd.Parameters.AddWithValue("@ContractType", PStr(Data[19]));
                    cmd.Parameters.AddWithValue("@SupplyOrderNo", PStr(Data[20]));
                    cmd.Parameters.AddWithValue("@SupplyOrderDate", PDate(Data[21]));
                    cmd.Parameters.AddWithValue("@RetainedValue", PD(Data[22]));
                    cmd.Parameters.AddWithValue("@InvoiceType", PStr(Data[23]));
                    cmd.Parameters.AddWithValue("@Currency", PStr(Data[24]));
                    cmd.Parameters.AddWithValue("@ExchangeRate", PD(Data[25]));
                    cmd.Parameters.AddWithValue("@PricedDeliveryPermitType", PStr(Data[26]));
                    cmd.Parameters.AddWithValue("@PricedDeliveryPermitNo", PStr(Data[27]));
                    cmd.Parameters.AddWithValue("@DeliveryPermitValue", PD(Data[28]));
                    cmd.Parameters.AddWithValue("@DeliveryPermitDate", PDate(Data[29]));
                    cmd.Parameters.AddWithValue("@UPACode", PStr(Data[30]));
                    cmd.Parameters.AddWithValue("@InvoiceDate", PDate(Data[31]));
                    cmd.Parameters.AddWithValue("@DeliveryDate", PDate(Data[32]));
                    cmd.Parameters.AddWithValue("@PaymentStatus", PStr(Data[33]));
                    cmd.Parameters.AddWithValue("@PaymentBatchNo", PStr(Data[34]));
                    cmd.Parameters.AddWithValue("@PaymentDate", PDate(Data[35]));
                    cmd.Parameters.AddWithValue("@MedicineSupplement", PStr(Data[36]));
                    cmd.Parameters.AddWithValue("@PricedUnpriced", PStr(Data[37]));
                    cmd.Parameters.AddWithValue("@LocalImported", PStr(Data[38]));
                    cmd.Parameters.AddWithValue("@Taxable", PStr(Data[39]));
                    cmd.Parameters.AddWithValue("@NonTaxable", PStr(Data[40]));
                    cmd.Parameters.AddWithValue("@Returns", PD(Data[41]));
                    cmd.Parameters.AddWithValue("@ReturnSettlementStatus", PStr(Data[42]));
                    cmd.Parameters.AddWithValue("@InspectionAddition", PStr(Data[43]));
                    cmd.Parameters.AddWithValue("@Notes", PStr(Data[44]));
                    cmd.Parameters.AddWithValue("@Entitlement", PD(Data[45]));
                    cmd.Parameters.AddWithValue("@ActualReceiptDateNewInvoice", PDate(Data[46]));
                    cmd.Parameters.AddWithValue("@ActualReceiptDateInspection", PDate(Data[47]));
                    cmd.Parameters.AddWithValue("@UPAInvoiceStatus", PStr(Data[48]));
                    cmd.Parameters.AddWithValue("@Collector", PStr(Data[49]));
                    cmd.Parameters.AddWithValue("@GPCode", PStr(Data[50]));
                    cmd.Parameters.AddWithValue("@PricedPermitValue", PD(Data[51]));
                    cmd.Parameters.AddWithValue("@InvoiceDateFY", PStr(Data[52]));
                    cmd.Parameters.AddWithValue("@FundTypePermit", PStr(Data[53]));
                    cmd.Parameters.AddWithValue("@FundTypeInspection", PStr(Data[54]));
                    cmd.Parameters.AddWithValue("@RegularStamps", PD(Data[55]));
                    cmd.Parameters.AddWithValue("@AdditionalStamps", PD(Data[56]));
                    cmd.Parameters.AddWithValue("@CommIndProfits", PD(Data[57]));
                    cmd.Parameters.AddWithValue("@VAT", PD(Data[58]));
                    cmd.Parameters.AddWithValue("@LatePenalty", PD(Data[59]));
                    cmd.Parameters.AddWithValue("@ReturnsClaims", PD(Data[60]));
                    cmd.Parameters.AddWithValue("@MiscRevenues", PD(Data[61]));
                    cmd.Parameters.AddWithValue("@NetDeductionAdvance", PD(Data[62]));
                    cmd.Parameters.AddWithValue("@NetTransferredBank", PD(Data[63]));
                    cmd.Parameters.AddWithValue("@CollectionStatus", PStr(Data[64]));
                    cmd.Parameters.AddWithValue("@Inspected", PBit(Data[65]));
                    cmd.Parameters.AddWithValue("@Status", PStr(Data[66]));
                    cmd.Parameters.AddWithValue("@iSID", PStr(Data[67]));
                    cmd.Parameters.AddWithValue("@iEntryTime", DateTime.Now);

                    try
                    {
                        conn.Open();

                        // Overwrite Logic (Duplicate Method): Delete existing duplicate before Insert
                        string iSID = Data[67]; 
                        if (!string.IsNullOrEmpty(iSID))
                        {
                            using (System.Data.SqlClient.SqlCommand cmdDelete = new System.Data.SqlClient.SqlCommand("DELETE FROM [POS].[UPA_Transaction_Uploads] WHERE iSID = @iSID", conn))
                            {
                                cmdDelete.Parameters.AddWithValue("@iSID", iSID);
                                cmdDelete.ExecuteNonQuery();
                            }
                        }

                        cmd.ExecuteNonQuery();
                        result = "{\"iClass\":\"Success\", \"iMessage\":\"Saved Successfully\"}";
                    }
                    catch (Exception ex)
                    {
                        result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + ex.Message + "\"}";
                    }
                }
            }
            return result;
        }
    }
}
