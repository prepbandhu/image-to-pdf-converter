# Load Balancer Setup - Image to PDF Converter

## Architecture Overview

```
                    Users
                      |
                  (Port 80)
                      |
                   nginx
              (Load Balancer)
                      |
        ______________|______________
        |      |      |      |
     3001   3002   3003   3004
        |      |      |      |
    Node.js instances (PM2 managed)
    converter-1, converter-2, converter-3, converter-4
```

## How It Works

1. **Nginx Load Balancer** - Distributes incoming requests across 4 Node.js backend servers
2. **Round-Robin Distribution** - Requests are distributed evenly (1:1:1:1 ratio)
3. **Health Checks** - Automatically skips failed servers (max_fails=3, fail_timeout=30s)
4. **Keep-Alive** - Maintains persistent connections for better performance

## PM2 Process Management

All Node.js instances are managed by PM2 for:
- ✓ Automatic restart on crash
- ✓ Memory limit protection
- ✓ Process monitoring
- ✓ Log management
- ✓ Zero-downtime reload

## Useful PM2 Commands

### Monitor Processes
```bash
pm2 status          # View all processes
pm2 monit           # Real-time monitoring
pm2 logs            # View logs
pm2 logs converter-1   # Specific process logs
```

### Process Management
```bash
pm2 restart all     # Restart all instances
pm2 stop all        # Stop all instances
pm2 delete all      # Remove all processes
pm2 reload ecosystem.config.js  # Reload with zero downtime
```

### Make PM2 Auto-Start on Boot
```bash
pm2 startup
pm2 save
```

## Current Configuration

- **Upstream Servers**: 4 instances on ports 3001, 3002, 3003, 3004
- **Load Balancing**: Round-robin with equal weight
- **Timeout**: 600 seconds (10 minutes) for large file conversions
- **Logs**: All logs stored in `./logs/` directory

## Performance Benefits

✓ **Concurrent Users**: Can handle 4-8 simultaneous conversions
✓ **Failover**: If one server fails, others still process requests
✓ **Horizontal Scaling**: Easy to add more instances
✓ **Memory Efficiency**: Automatic restart if memory limit exceeded
✓ **No Downtime**: Updates can be deployed without stopping service

## Scaling Up

To add more instances, edit `ecosystem.config.js` and add more app entries with different PORT values, then run:
```bash
pm2 restart ecosystem.config.js
```

Update nginx upstream block in `C:\nginx\nginx-1.24.0\conf\nginx.conf` to include new servers.
