# LINUX-NOTES.md
## Week 8 – Linux and SSH

# 1. Linux Basics

Linux is an open-source operating system widely used for servers and development.

Ubuntu is a Linux distribution.

| Command / Path | Definition |
|---|---|
| `pwd` | Shows current directory |
| `ls` | Lists files and folders |
| `ls -l` | Lists files with details |
| `ls -a` | Shows hidden files |
| `ls -la` | Shows all files with details |
| `cd folder` | Moves into a folder |
| `cd ..` | Moves to parent directory |
| `cd ~` | Moves to home directory |
| `cd /` | Moves to root directory |

### Important Directories

| Directory | Definition |
|---|---|
| `/` | Root directory |
| `/home` | User directories |
| `/etc` | Configuration files |
| `/var/log` | System and application logs |
| `/var/www` | Common website file location |
| `/tmp` | Temporary files |
| `/root` | Root user's home directory |
| `~` | Current user's home directory |

# 2. File and Folder Management

Commands used to create, copy, move and delete files and directories.

| Command | Definition |
|---|---|
| `mkdir folder` | Creates a folder |
| `mkdir -p a/b` | Creates nested folders |
| `touch file.txt` | Creates an empty file |
| `cp a.txt b.txt` | Copies a file |
| `cp -r folder backup` | Copies a folder recursively |
| `mv old.txt new.txt` | Renames a file |
| `mv file.txt folder/` | Moves a file |
| `rm file.txt` | Deletes a file |
| `rm -i file.txt` | Deletes after confirmation |
| `rmdir folder` | Removes an empty folder |
| `rm -r folder` | Removes a folder and contents |

**Warning:** `rm -rf` can permanently remove files without confirmation. Use carefully.

# 3. Reading Files

Commands used to view file contents.

| Command | Definition |
|---|---|
| `cat file.txt` | Displays complete file |
| `less file.txt` | Reads file page by page |
| `head file.txt` | Displays first 10 lines |
| `head -n 5 file.txt` | Displays first 5 lines |
| `tail file.txt` | Displays last 10 lines |
| `tail -n 20 file.txt` | Displays last 20 lines |
| `tail -f app.log` | Monitors new log entries |

Press `q` to exit `less` and `Ctrl + C` to stop `tail -f`.

# 4. Searching Files and Text

`grep` searches for text inside files. `find` searches for files and folders.

### grep Commands

| Command | Definition |
|---|---|
| `grep "error" app.log` | Searches for error |
| `grep -i "error" app.log` | Case-insensitive search |
| `grep -n "error" app.log` | Shows matching line numbers |
| `grep -c "error" app.log` | Counts matching lines |
| `grep -v "error" app.log` | Shows non-matching lines |
| `grep -r "error" folder/` | Searches recursively |

### find Commands

| Command | Definition |
|---|---|
| `find . -name "file.txt"` | Finds a file by name |
| `find . -iname "FILE.txt"` | Case-insensitive filename search |
| `find . -type f` | Finds files |
| `find . -type d` | Finds directories |
| `find /home -name "*.txt"` | Finds text files |

# 5. Pipes and Redirection

Pipes pass command output to another command. Redirection saves output to files.

| Operator / Command | Definition |
|---|---|
| `\|` | Sends output to another command |
| `>` | Writes output and overwrites existing content |
| `>>` | Appends output to a file |
| `wc -l file.txt` | Counts lines |
| `echo "Hello" > file.txt` | Writes text to a file |
| `echo "New line" >> file.txt` | Appends text |
| `ls -l \| less` | Displays listing page by page |
| `grep "ERROR" app.log \| wc -l` | Counts matching error lines |

# 6. Linux Permissions

Permissions control who can read, write and execute files.

### Permission Types

| Permission | Symbol | Value |
|---|---|---|
| Read | `r` | 4 |
| Write | `w` | 2 |
| Execute | `x` | 1 |

### Permission Categories

- Owner: File owner.
- Group: Users belonging to the file's group.
- Others: All other users.

### Commands

| Command | Definition |
|---|---|
| `ls -l` | Displays file permissions |
| `chmod u+x file.sh` | Adds execute permission to owner |
| `chmod u-w file.txt` | Removes owner's write permission |
| `chmod g+r file.txt` | Adds group read permission |
| `chmod 755 file.sh` | Owner all; group and others read/execute |
| `chmod 644 file.txt` | Owner read/write; others read |
| `chown user:group file.txt` | Changes ownership |
| `sudo command` | Runs command with elevated privileges |

# 7. Linux Processes

A process is a program that is currently running.

| Command | Definition |
|---|---|
| `ps aux` | Lists running processes |
| `ps aux \| head` | Shows first 10 process entries |
| `top` | Monitors processes in real time |
| `htop` | Interactive process monitor |
| `kill PID` | Sends termination signal to a process |
| `ps aux --sort=-%mem \| head` | Shows processes using the most memory |
| `ss -ltnp` | Shows listening TCP ports and process information |
| `ss -ltnp \| grep 8000` | Searches for port 8000 |

Press `q` to exit `top`.

**Safety:** Never stop unknown or system processes. Ask before making changes on shared servers.

# 8. Disk and Memory Management

Disk stores data permanently. RAM temporarily stores data used by running programs.

| Command | Definition |
|---|---|
| `df -h` | Shows disk space |
| `du -sh folder` | Shows folder size |
| `du -sh .` | Shows current directory size |
| `free -h` | Shows RAM and swap usage |

# 9. APT Package Management

APT (Advanced Package Tool) manages software packages in Ubuntu.

| Command | Definition |
|---|---|
| `sudo apt update` | Updates package information |
| `sudo apt upgrade` | Upgrades installed packages |
| `sudo apt install git` | Installs Git |
| `sudo apt remove git` | Removes Git |
| `apt search nginx` | Searches for a package |
| `apt show nginx` | Displays package details |
| `apt list --installed` | Lists installed packages |
| `sudo apt autoremove` | Removes unnecessary automatically installed packages |
| `git --version` | Checks Git version |

# 10. Environment Variables

Environment variables store configuration and information used by programs.

| Command | Definition |
|---|---|
| `echo $HOME` | Displays home directory |
| `echo $USER` | Displays current username |
| `echo $SHELL` | Displays current shell |
| `printenv` | Displays environment variables |
| `printenv HOME` | Displays a specific variable |
| `export NAME="value"` | Creates and exports a variable |
| `unset NAME` | Removes an environment variable |

### Python Environment Variable

```python
import os

database_url = os.getenv("DATABASE_URL")
```

`os.getenv()` reads an environment variable in Python.

**Security:** Never hardcode passwords, API keys or JWT secrets in source code or commit them to GitHub.

# 11. SSH (Secure Shell)

SSH provides an encrypted connection to a remote computer.

### SSH Commands

| Command | Definition |
|---|---|
| `ssh -V` | Checks SSH version |
| `ls -la ~/.ssh` | Lists SSH files |
| `ssh-keygen -t ed25519 -C "cloudus-week8"` | Generates an SSH key pair |
| `cat ~/.ssh/cloudus_week8_ed25519.pub` | Displays public key |
| `ssh username@server-ip` | Connects to remote server |
| `ssh -i keyfile username@server-ip` | Connects using a specified key |
| `whoami` | Displays current username |
| `hostname` | Displays computer hostname |
| `uptime` | Displays system uptime |
| `exit` | Disconnects SSH session |

### SSH Key Types

- Public key (`.pub`): Shared with the authorised server administrator.
- Private key: Kept secret on your computer.

Never share your private key or its passphrase.

Verify the server's host-key fingerprint before accepting a first-time connection.

# 12. SCP (Secure Copy Protocol)

SCP securely transfers files between local and remote computers.

### Upload Files (Local → Server)

```bash
scp file.txt username@server-ip:/home/username/
```

### Download Files (Server → Local)

```bash
scp username@server-ip:/home/username/file.txt ~/Downloads/
```

### Upload Using SSH Key

```bash
scp -i ~/.ssh/cloudus_week8_ed25519 file.txt username@server-ip:/home/username/
```

### Download Using SSH Key

```bash
scp -i ~/.ssh/cloudus_week8_ed25519 username@server-ip:/home/username/file.txt ~/Downloads/
```

### Copy Directories

```bash
scp -r folder username@server-ip:/home/username/
```

`-r` copies directories recursively.

# 13. Linux Practical Commands

### Create a Practice Directory

```bash
mkdir -p ~/practice
cd ~/practice
touch file1.txt file2.txt file3.txt
```

### Rename, Copy and Delete

```bash
mv file1.txt renamed.txt
cp file2.txt file2-copy.txt
rm -i file3.txt
```

### Read Logs

```bash
tail -n 20 /var/log/APPROVED_LOG_FILE
```

### Count Errors in Logs

```bash
grep -i "error" /var/log/APPROVED_LOG_FILE | wc -l
```

### Find Highest Memory-Using Processes

```bash
ps aux --sort=-%mem | head
```

### Create and Run Shell Script

```bash
nano hello.sh
```

Script:

```bash
#!/bin/bash
echo "My Linux script is running"
```

Run:

```bash
./hello.sh
```

Give execute permission:

```bash
chmod u+x hello.sh
```

Run again:

```bash
./hello.sh
```

### Check Server Information

```bash
pwd
whoami
df -h
uptime
```

# 14. Server Safety Rules

1. Never restart a server without permission.
2. Never delete files you did not create.
3. Never kill unknown processes.
4. Never use sudo without approval.
5. Never modify server configuration without permission.
6. Never share private SSH keys or passwords.
7. Check your current directory before deleting files.
8. Ask before installing or removing software.
9. Verify SSH host fingerprints.
10. Transfer only authorised files.

---

**End of Week 8 – Linux and SSH Notes**